import { EMAIL_MESSAGE, isEmail } from "./email";

export const INQUIRY_TYPES = ["supply", "project", "education", "use"] as const;
export type InquiryType = (typeof INQUIRY_TYPES)[number];

export const DEFAULT_INQUIRY_TYPE: InquiryType = "supply";

export function parseInquiryType(value: unknown): InquiryType | null {
  return INQUIRY_TYPES.find((type) => type === value) ?? null;
}

type TextFieldName =
  "organization" | "department" | "name" | "email" | "phone" | "region" | "resource" | "plan";
type ChoiceFieldName = "collaborationAreas" | "educationTargets" | "useTargets";
export type InquiryFieldName = TextFieldName | ChoiceFieldName;

export type InquiryField =
  | {
      kind: "text";
      name: TextFieldName;
      label: string;
      placeholder: string;
      inputType: "text" | "email" | "tel";
      autoComplete?: string;
      format?: (value: string) => string;
    }
  | {
      kind: "textarea";
      name: TextFieldName;
      label: string;
      mailLabel: string;
      placeholder: string;
    }
  | {
      kind: "choices";
      name: ChoiceFieldName;
      label: string;
      options: readonly string[];
    };

export type InquiryForm = {
  type: InquiryType;
  title: string;
  cardTitle: readonly [string, string];
  rows: readonly (readonly InquiryField[])[];
};

export const TEXT_MAX_LENGTH = 100;
export const LONG_TEXT_MAX_LENGTH = 500;

const ORGANIZATION = {
  kind: "text",
  name: "organization",
  label: "기업 또는 기관명",
  placeholder: "기관명을 작성해주세요",
  inputType: "text",
  autoComplete: "organization",
} as const satisfies InquiryField;

const DEPARTMENT = {
  kind: "text",
  name: "department",
  label: "소속/부서",
  placeholder: "소속된 부서를 작성해주세요",
  inputType: "text",
} as const satisfies InquiryField;

const CONTACT_NAME = {
  kind: "text",
  name: "name",
  label: "담당자명",
  placeholder: "담당자 이름을 작성해주세요",
  inputType: "text",
  autoComplete: "name",
} as const satisfies InquiryField;

const EMAIL = {
  kind: "text",
  name: "email",
  label: "이메일",
  placeholder: "abcde@zaone.com",
  inputType: "email",
  autoComplete: "email",
} as const satisfies InquiryField;

const PHONE = {
  kind: "text",
  name: "phone",
  label: "연락처",
  placeholder: "000-0000-0000",
  inputType: "tel",
  autoComplete: "tel",
  format: formatPhoneNumber,
} as const satisfies InquiryField;

export function formatPhoneNumber(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (value.trim().startsWith("+82")) digits = `0${digits.slice(2).replace(/^0/, "")}`;

  if (digits.startsWith("1")) {
    const number = digits.slice(0, 8);
    return number.length <= 4 ? number : `${number.slice(0, 4)}-${number.slice(4)}`;
  }
  const [prefix, max] = digits.startsWith("02")
    ? [2, 10]
    : digits.startsWith("050")
      ? [4, 12]
      : [3, 11];
  const number = digits.slice(0, max);
  const head = number.slice(0, prefix);
  if (number.length <= prefix) return number;
  if (number.length <= prefix + 3) return `${head}-${number.slice(prefix)}`;
  const middle = number.length === max ? 4 : 3;
  return `${head}-${number.slice(prefix, prefix + middle)}-${number.slice(prefix + middle)}`;
}

export const INQUIRY_FORMS: Record<InquiryType, InquiryForm> = {
  supply: {
    type: "supply",
    title: "휴면자원 공급 문의",
    cardTitle: ["휴면자원", "공급 문의"],
    rows: [
      [ORGANIZATION],
      [DEPARTMENT, CONTACT_NAME],
      [EMAIL, PHONE],
      [
        {
          kind: "textarea",
          name: "resource",
          label: "자원에 대해 간단히 알려주세요",
          mailLabel: "자원 설명",
          placeholder: "예시) 자동차 시트 샘플을 만들고 남은 가죽이 있습니다.",
        },
      ],
    ],
  },
  project: {
    type: "project",
    title: "프로젝트 협력 문의",
    cardTitle: ["프로젝트", "협력 문의"],
    rows: [
      [ORGANIZATION],
      [DEPARTMENT, CONTACT_NAME],
      [EMAIL, PHONE],
      [
        {
          kind: "choices",
          name: "collaborationAreas",
          label: "관심 있는 협력 분야",
          options: [
            "자원순환",
            "ESG・CSR",
            "임직원 참여",
            "미래세대 교육",
            "브랜드・고객 경험",
            "공간・지역",
            "아직 정해지지 않음",
            "기타",
          ],
        },
      ],
    ],
  },
  education: {
    type: "education",
    title: "교육 프로그램 문의",
    cardTitle: ["교육 프로그램", "문의"],
    rows: [
      [ORGANIZATION, CONTACT_NAME],
      [EMAIL, PHONE],
      [
        {
          kind: "choices",
          name: "educationTargets",
          label: "교육 대상",
          options: [
            "영유아",
            "초등학생",
            "청소년",
            "교사・교육자",
            "임직원",
            "가족・지역주민",
            "미정",
            "기타",
          ],
        },
      ],
    ],
  },
  // Give & Use의 "기관 멤버십 신청하기"가 이 폼으로 온다.
  use: {
    type: "use",
    title: "휴면자원 사용 문의",
    cardTitle: ["휴면자원", "사용 문의"],
    rows: [
      [{ ...ORGANIZATION, label: "기관명" }, CONTACT_NAME],
      [EMAIL, PHONE],
      [
        {
          kind: "text",
          name: "region",
          label: "이용지역",
          placeholder: "시 / 군 / 구를 입력해주세요",
          inputType: "text",
        },
      ],
      [
        {
          kind: "choices",
          name: "useTargets",
          label: "주요 이용 대상",
          options: [
            "영유아",
            "초등학생",
            "청소년",
            "성인",
            "교사・교육자",
            "가족・지역주민",
            "미정",
            "기타",
          ],
        },
      ],
      [
        {
          kind: "textarea",
          name: "plan",
          label: "활용 계획",
          mailLabel: "활용 계획",
          placeholder:
            "예시) 도서관 어린이 프로그램에서 다양한 재료를 지속적으로 사용하고 싶습니다.",
        },
      ],
    ],
  },
};

export function inquiryFields(type: InquiryType): InquiryField[] {
  return INQUIRY_FORMS[type].rows.flat();
}

// 입력값. 여러 문의가 같은 이름의 칸(담당자명 등)을 함께 써서, 카드를 바꿔도 이미 쓴 값이 남는다.
export type InquiryValues = Partial<Record<TextFieldName, string>> &
  Partial<Record<ChoiceFieldName, string[]>>;

export type InquiryErrors = Partial<Record<InquiryFieldName, string>>;

export const REQUIRED_MESSAGE = "필수 입력 항목입니다.";
const CHOICE_REQUIRED_MESSAGE = "하나 이상 골라주세요.";
const PHONE_MESSAGE = "전화번호를 확인해주세요. 예) 010-1234-5678";

const PHONE_DIGITS = /^(?:02\d{7,8}|050\d{8,9}|0[1-9]\d{8,9}|1[5-9]\d{6})$/;

export function checkField(field: InquiryField, values: InquiryValues): string | null {
  if (field.kind === "choices") {
    return (values[field.name]?.length ?? 0) > 0 ? null : CHOICE_REQUIRED_MESSAGE;
  }
  const value = values[field.name]?.trim() ?? "";
  if (!value) return REQUIRED_MESSAGE;
  const maxLength = field.kind === "textarea" ? LONG_TEXT_MAX_LENGTH : TEXT_MAX_LENGTH;
  if (Array.from(value).length > maxLength) return `${maxLength}자까지 입력할 수 있어요.`;
  if (field.name === "email" && !isEmail(value)) return EMAIL_MESSAGE;
  if (field.name === "phone" && !PHONE_DIGITS.test(value.replace(/\D/g, ""))) return PHONE_MESSAGE;
  return null;
}

export function validateInquiry(type: InquiryType, values: InquiryValues): InquiryErrors {
  const errors: InquiryErrors = {};
  for (const field of inquiryFields(type)) {
    const error = checkField(field, values);
    if (error) errors[field.name] = error;
  }
  return errors;
}

export type InquiryRequest = {
  type: InquiryType;
  values: InquiryValues;
  consent: true;
  website?: string;
};

export type Inquiry = { type: InquiryType; values: InquiryValues };

const INVISIBLE = /[\p{Cf}\p{Cc}]/gu;
const INVISIBLE_EXCEPT_NEWLINE = /(?![\n\t])[\p{Cf}\p{Cc}]/gu;

function cleanText(value: string, multiline: boolean): string {
  const normalized = value.normalize("NFC").replace(/\r\n?/g, "\n");
  return multiline
    ? normalized.replace(INVISIBLE_EXCEPT_NEWLINE, "").trim()
    : normalized.replace(/\s+/g, " ").replace(INVISIBLE, "").trim();
}

export function parseInquiryRequest(body: unknown): { inquiry: Inquiry; isBot: boolean } | null {
  if (typeof body !== "object" || body === null) return null;
  const { type: rawType, values: rawValues, consent, website } = body as Record<string, unknown>;
  const type = parseInquiryType(rawType);
  if (!type || consent !== true) return null;
  if (typeof rawValues !== "object" || rawValues === null) return null;
  const input = rawValues as Record<string, unknown>;

  const values: InquiryValues = {};
  for (const field of inquiryFields(type)) {
    const raw = input[field.name];
    if (field.kind === "choices") {
      if (!Array.isArray(raw)) return null;
      values[field.name] = field.options.filter((option) => raw.includes(option));
    } else {
      if (typeof raw !== "string") return null;
      const text = cleanText(raw, field.kind === "textarea");
      values[field.name] = field.kind === "text" && field.format ? field.format(text) : text;
    }
  }
  if (Object.keys(validateInquiry(type, values)).length > 0) return null;
  return { inquiry: { type, values }, isBot: typeof website === "string" && website !== "" };
}
