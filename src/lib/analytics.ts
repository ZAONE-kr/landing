import type { Mixpanel } from "mixpanel-browser";

export const ANALYTICS_EVENTS = {
  donate: "후원 버튼 클릭",
  inquiry: "문의 접수",
  newsletter: "뉴스레터 구독",
} as const;

type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];

export const TRACK_EVENT_ATTRIBUTE = "data-track-event";

let client: Mixpanel | null = null;
let starting: Promise<void> | null = null;

export function startAnalytics(token: string) {
  starting ??= import("mixpanel-browser/dist/mixpanel-with-async-modules.cjs.js").then(
    ({ default: mixpanel }) => {
      mixpanel.init(token, {
        autocapture: { pageview: "url-with-path" },
        record_sessions_percent: 50,
        record_mask_all_text: false,
        record_block_selector: "",
      });
      client = mixpanel;
    },
  );
  return starting;
}

// SDK를 받기 전이거나 켜지 않은 환경(로컬·미리보기 배포)에서는 아무것도 보내지 않는다.
export function trackEvent(name: AnalyticsEvent, properties?: Record<string, string>) {
  client?.track(name, properties);
}
