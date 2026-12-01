import { ABOUT_STORY_PATH } from "@/sanity/aboutStory";

/*
 * 여러 페이지가 함께 쓰는 링크 주소. 갈 곳은 IA(Figma 572:2, 2026-10-12 공유)를 따른다.
 */

// 교육·훈련 프로그램을 운영하는 외부 사이트. 이 사이트의 ZAONE LAB 소개(/zaone-lab)와 다른 곳이고 새 탭으로 연다.
export const ZAONE_LAB_PROGRAMS_URL = "https://lab.zaone.org/";

// 후원 결제 페이지(Donus). 헤더·푸터의 후원하기는 후원하기 페이지(/donation)로 가고, 그 페이지의 버튼이 여기를 새 탭으로 연다.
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
