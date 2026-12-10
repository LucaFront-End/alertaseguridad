import { HOME_DATA } from '../data/homeData';
import { SERVICES_CATALOG } from '../data/servicesData';
import type { HomePageData, ServicesCatalogData } from '../types/cms';

/**
 * Wix Headless Adapter (Phase 2 Ready)
 * -----------------------------------
 * In Phase 1, this returns typed static brand data immediately with zero render flash.
 * In Phase 2, set `VITE_WIX_CLIENT_ID` and connect `@wix/sdk` + `@wix/data`
 * (collections: `Servicios`, `Testimonios`, `Clientes`, `Zonas`) inside `fetchHomeContent()`
 * and `submitSecurityInquiry()`.
 */

export interface SecurityInquiryPayload {
  vertical: string;
  companyOrName: string;
  phone: string;
  city: string;
  notes?: string;
}

export interface SecurityInquiryResult {
  ok: boolean;
  mode: 'wix-headless' | 'local-preview';
  referenceCode: string;
}

const WIX_CLIENT_ID = import.meta.env.VITE_WIX_CLIENT_ID as string | undefined;

export async function fetchHomeContent(): Promise<HomePageData> {
  // Phase 2 hook:
  // if (WIX_CLIENT_ID) {
  //   const client = createClient({ modules: { items }, auth: OAuthStrategy({ clientId: WIX_CLIENT_ID }) });
  //   const { items: services } = await client.items.queryDataItems({ dataCollectionId: 'Servicios' }).find();
  //   ...map Wix CMS fields onto HomePageData
  // }
  return HOME_DATA;
}

export async function fetchServicesCatalog(): Promise<ServicesCatalogData> {
  // Phase 2 hook: query Wix Data `Servicios` & `ServiciosDetalle` collections
  return SERVICES_CATALOG;
}

export async function submitSecurityInquiry(
  payload: SecurityInquiryPayload
): Promise<SecurityInquiryResult> {
  // Phase 2 hook:
  // If WIX_CLIENT_ID is configured, submit directly to Wix Data / Wix Forms API.
  const ref = `ALR-${Math.floor(1000 + Math.random() * 9000)}`;
  void payload;

  return {
    ok: true,
    mode: WIX_CLIENT_ID ? 'wix-headless' : 'local-preview',
    referenceCode: ref,
  };
}
