import type { AuthError } from "@supabase/supabase-js";

const messages: Record<string, string> = {
  invalid_credentials: "이메일 또는 비밀번호가 올바르지 않습니다.",
  email_not_confirmed:
    "이메일 인증이 완료되지 않았습니다. 메일함의 인증 링크를 눌러주세요.",
  user_banned: "사용이 정지된 계정입니다.",
  user_already_exists: "이미 가입된 이메일입니다.",
  email_exists: "이미 가입된 이메일입니다.",
  email_address_invalid: "사용할 수 없는 이메일 주소입니다.",
  validation_failed: "이메일 형식이 올바르지 않습니다.",
  email_address_not_authorized: "인증 메일을 보낼 수 없는 이메일 주소입니다.",
  weak_password:
    "비밀번호가 너무 약합니다. 더 길고 복잡한 비밀번호를 사용해주세요.",
  same_password: "기존 비밀번호와 다른 비밀번호를 입력해주세요.",
  signup_disabled: "현재 회원가입을 받지 않습니다.",
  email_provider_disabled: "현재 이메일 로그인과 회원가입을 사용할 수 없습니다.",
  over_email_send_rate_limit:
    "인증 메일 발송 한도를 넘었습니다. 잠시 후 다시 시도해주세요.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해주세요.",
};

// fallback은 위 목록에 없는 오류(네트워크 오류 등)에 보여줄 문구
export function getAuthErrorMessage(error: AuthError, fallback: string) {
  return messages[error.code ?? ""] ?? fallback;
}
