import { ABOUT_STORY_PATH } from "@/sanity/aboutStory";
export const ZAONE_LAB_PROGRAMS_URL = "https://lab.zaone.org/";
export const DONUS_DONATE_URL = "https://secure.donus.org/zaone/pay/step1";

export const CONTACT_FORM_HREF = {
  // 휴면자원 공급 문의
  supply: "/contact?type=supply#contact-form",
  // 휴면자원 사용 문의(기관 멤버십 신청)
  use: "/contact?type=use#contact-form",
  // 프로젝트 협력 문의
  project: "/contact?type=project#contact-form",
  // 교육 프로그램 문의
  education: "/contact?type=education#contact-form",
} as const;

export const NOTICE_LIST_HREF = {
  businessNews: "/contact?notice=news#notices",
  businessReport: "/contact?notice=report#notices",
} as const;

export const NEW_TAB_PROPS = { target: "_blank", rel: "noopener noreferrer" } as const;

const EXTERNAL_HREF = /^https?:\/\//i;
const ABOUT_STORY_HREF = new RegExp(`^${ABOUT_STORY_PATH}/[^/?#]+`);

export function opensInNewTab(href: string): boolean {
  return EXTERNAL_HREF.test(href) || ABOUT_STORY_HREF.test(href);
}

export function linkTargetProps(href: string) {
  return opensInNewTab(href) ? NEW_TAB_PROPS : {};
}
