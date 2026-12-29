export const SITE_URL =
  import.meta.env.VITE_SITE_URL || "https://masjidalezz.com";

export const LAUNCHGOOD_DONATE_URL =
  "https://www.launchgood.com/support_masjidalezz";

export const WHATSAPP_GROUP_REGISTRATION_FORM_URL =
  "https://forms.cloud.microsoft/r/QwnbyWM9tH?origin=lprLink";


const SAMPLE_PROGRAMS_CSV_URL = "/programs-sample.csv";

/**
 * Google Sheet with programs/events, published via
 * File > Share > Publish to web, choosing the programs tab and CSV.
 * Falls back to a sample file until a sheet is connected.
 */
export const PROGRAMS_CSV_URL =
  import.meta.env.VITE_PROGRAMS_CSV_URL || SAMPLE_PROGRAMS_CSV_URL;

export const IS_SAMPLE_PROGRAMS_SHEET =
  PROGRAMS_CSV_URL === SAMPLE_PROGRAMS_CSV_URL;
