/**
 * Wix Inbox v2 + Wix CRM Contacts Serverless Endpoint for ALERTA Seguridad Privada
 */

const WIX_API_BASE = 'https://www.wixapis.com';
const DEFAULT_WIX_SITE_ID = '2182a15b-716b-4f27-b6ab-f8b612a4574b';

function getWixCredentials() {
  const apiKey = (process.env.WIX_API_KEY || '').trim();
  const siteId = (process.env.WIX_SITE_ID || DEFAULT_WIX_SITE_ID).trim();
  return { apiKey, siteId };
}

async function wixFetch(path, options = {}) {
  const { apiKey, siteId } = getWixCredentials();

  const url = `${WIX_API_BASE}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: apiKey,
      'wix-site-id': siteId,
      ...(options.headers || {}),
    },
  });

  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(
      `Wix API returned non-JSON (status ${res.status}): ${text.slice(0, 300)}`
    );
  }

  if (!res.ok) {
    const msg =
      data?.message ||
      data?.details?.validationError?.fieldViolations?.[0]?.description ||
      data?.details?.applicationError?.description ||
      JSON.stringify(data);
    const err = new Error(`Wix API error ${res.status}: ${msg}`);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

function parseBody(rawBody) {
  if (!rawBody) return {};
  if (typeof rawBody === 'string') {
    try {
      return JSON.parse(rawBody || '{}');
    } catch {
      return {};
    }
  }
  return rawBody;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const body = parseBody(req.body);
  const action = req.query?.action || body?.action;

  if (!action) {
    return res.status(400).json({ error: 'Missing action parameter' });
  }

  const { apiKey, siteId } = getWixCredentials();
  if (!apiKey || !siteId) {
    return res.status(500).json({
      error:
        'Wix credentials not configured. Set WIX_API_KEY and WIX_SITE_ID in environment variables.',
    });
  }

  try {
    // ─── DIAGNOSTIC ──────────────────────────────────────────────────────────
    if (action === 'diagnostic') {
      const diag = {
        siteIdLength: siteId.length,
        siteIdStart: `${siteId.slice(0, 8)}...`,
        siteIdIsGuid:
          /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
            siteId
          ),
        apiKeyLength: apiKey.length,
        apiKeyPrefix: apiKey.slice(0, 4),
        apiKeyLooksValid: apiKey.startsWith('IST.') && apiKey.length > 50,
      };

      let testResult = null;
      try {
        const testRes = await wixFetch('/contacts/v4/contacts/query', {
          method: 'POST',
          body: JSON.stringify({
            query: { paging: { limit: 1 } },
          }),
        });
        testResult = {
          success: true,
          count: testRes.contacts?.length || 0,
        };
      } catch (err) {
        testResult = {
          success: false,
          error: err.message,
          status: err.status,
          wixData: err.data,
        };
      }

      return res.status(200).json({ diagnostic: diag, testResult });
    }

    // ─── INIT ────────────────────────────────────────────────────────────────
    if (action === 'init') {
      const { name, email, phone, city, sourceLanding, currentPage } = body;
      if (!email || !String(email).trim()) {
        return res
          .status(400)
          .json({ error: 'Email is required for chat initialization' });
      }

      const cleanEmail = String(email).trim().toLowerCase();
      const nameParts = String(name || 'Visitante')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
      const firstName = nameParts[0] || 'Visitante';
      const lastName = nameParts.slice(1).join(' ') || undefined;

      let contactId = null;

      // 1. Look up existing contact by email
      try {
        const queryRes = await wixFetch('/contacts/v4/contacts/query', {
          method: 'POST',
          body: JSON.stringify({
            query: {
              filter: { 'primaryInfo.email': { $eq: cleanEmail } },
              paging: { limit: 1 },
            },
          }),
        });
        const items = queryRes.contacts || [];
        if (items.length > 0) {
          contactId = items[0].id || items[0]._id;
        }
      } catch (err) {
        console.error('[WixChat] Error querying contacts:', err.message);
      }

      // 2. Create contact if not found
      if (!contactId) {
        const buildContactInfo = (includePhone) => {
          const nameObj = { first: firstName };
          if (lastName) nameObj.last = lastName;

          const info = {
            name: nameObj,
            emails: {
              items: [{ tag: 'MAIN', email: cleanEmail }],
            },
          };

          if (includePhone && phone && String(phone).trim()) {
            info.phones = {
              items: [{ tag: 'MOBILE', phone: String(phone).trim() }],
            };
          }

          return info;
        };

        try {
          const createRes = await wixFetch('/contacts/v4/contacts', {
            method: 'POST',
            body: JSON.stringify({
              info: buildContactInfo(true),
              allowDuplicates: true,
            }),
          });
          contactId = createRes.contact?.id || createRes.contact?._id;
        } catch (err) {
          if (err.status === 400 && phone && String(phone).trim()) {
            // Retry without phone in case phone format triggers Wix Contacts v4 validation
            try {
              const retryRes = await wixFetch('/contacts/v4/contacts', {
                method: 'POST',
                body: JSON.stringify({
                  info: buildContactInfo(false),
                  allowDuplicates: true,
                }),
              });
              contactId = retryRes.contact?.id || retryRes.contact?._id;
            } catch (retryErr) {
              console.error(
                '[WixChat] Error creating contact (retry):',
                retryErr.message,
                JSON.stringify(retryErr.data || {})
              );
              return res.status(500).json({
                error: `Failed to create contact in CRM: ${retryErr.message}`,
                details: retryErr.message,
                wixData: retryErr.data,
              });
            }
          } else {
            console.error(
              '[WixChat] Error creating contact:',
              err.message,
              JSON.stringify(err.data || {})
            );
            return res.status(500).json({
              error: `Failed to create contact in CRM: ${err.message}`,
              details: err.message,
              wixData: err.data,
            });
          }
        }
      }

      if (!contactId) {
        return res
          .status(500)
          .json({ error: 'Could not retrieve or create contact ID' });
      }

      // 3. Get or create Inbox conversation
      let conversationId = null;
      try {
        const convoRes = await wixFetch('/inbox/v2/conversations', {
          method: 'POST',
          body: JSON.stringify({
            participantId: { contactId },
          }),
        });
        conversationId =
          convoRes.conversation?.id ||
          convoRes.conversationId ||
          convoRes.id;
      } catch (err) {
        console.error(
          '[WixChat] Error creating conversation:',
          err.message,
          JSON.stringify(err.data || {})
        );
        return res.status(500).json({
          error: `Failed to initialize conversation: ${err.message}`,
          details: err.message,
          wixData: err.data,
        });
      }

      if (!conversationId) {
        return res
          .status(500)
          .json({ error: 'Could not resolve conversationId from Wix Inbox' });
      }

      // 4. Optional business-only internal context note for ALERTA advisors in Wix Inbox
      if (city || sourceLanding || currentPage || phone) {
        try {
          await wixFetch('/inbox/v2/messages', {
            method: 'POST',
            body: JSON.stringify({
              conversationId,
              message: {
                content: {
                  basic: {
                    items: [
                      {
                        text: `📋 Datos de ingreso web ALERTA — Nombre: ${name || 'Visitante'} | Tel: ${phone || 'N/D'} | Municipio: ${city || 'Monterrey'} | Página: ${currentPage || '/'} | Landing origen: ${sourceLanding || '/'}`,
                      },
                    ],
                  },
                },
                direction: 'BUSINESS_TO_PARTICIPANT',
                visibility: 'BUSINESS',
              },
            }),
          });
        } catch (noteErr) {
          console.warn(
            '[WixChat] Non-fatal internal note warning:',
            noteErr.message
          );
        }
      }

      return res.status(200).json({ conversationId, contactId });
    }

    // ─── LIST MESSAGES ────────────────────────────────────────────────────────
    if (action === 'list') {
      const conversationId = req.query?.conversationId || body?.conversationId;
      if (!conversationId) {
        return res.status(400).json({ error: 'conversationId is required' });
      }

      try {
        const msgRes = await wixFetch(
          `/inbox/v2/messages?conversationId=${encodeURIComponent(
            String(conversationId)
          )}&visibility=BUSINESS_AND_PARTICIPANT`,
          { method: 'GET' }
        );
        const filteredMessages = (msgRes.messages || []).filter(
          (m) => m?.visibility !== 'BUSINESS'
        );
        return res.status(200).json({
          ...msgRes,
          messages: filteredMessages,
        });
      } catch (err) {
        console.error('[WixChat] Error listing messages:', err.message);
        return res.status(err.status || 500).json({
          error: 'Failed to list messages',
          details: err.message,
        });
      }
    }

    // ─── SEND MESSAGE ─────────────────────────────────────────────────────────
    if (action === 'send') {
      const { conversationId, text } = body;
      if (!conversationId || !text || !String(text).trim()) {
        return res
          .status(400)
          .json({ error: 'conversationId and text are required' });
      }

      try {
        const sendRes = await wixFetch('/inbox/v2/messages', {
          method: 'POST',
          body: JSON.stringify({
            conversationId,
            conversation_id: conversationId,
            message: {
              content: {
                basic: {
                  items: [{ text: String(text).trim() }],
                },
              },
              direction: 'PARTICIPANT_TO_BUSINESS',
              visibility: 'BUSINESS_AND_PARTICIPANT',
            },
            sendAs: 'PARTICIPANT',
            send_as: 'PARTICIPANT',
          }),
        });
        return res.status(200).json(sendRes);
      } catch (err) {
        console.error(
          '[WixChat] Error sending message:',
          err.message,
          JSON.stringify(err.data || {})
        );
        return res.status(err.status || 500).json({
          error: 'Failed to send message',
          details: err.message,
        });
      }
    }

    return res.status(400).json({ error: `Unknown action: ${action}` });
  } catch (globalErr) {
    console.error('[WixChat] Unexpected error:', globalErr.message);
    return res
      .status(500)
      .json({ error: 'Internal Server Error', details: globalErr.message });
  }
}
