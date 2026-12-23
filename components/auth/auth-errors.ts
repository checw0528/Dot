// Supabase 오류 코드를 사용자에게 보여줄 문장으로 바꾼다
const AUTH_ERROR_MESSAGES: Record<string, string> = {
  invalid_credentials: '이메일 또는 비밀번호가 맞지 않아요.',
  email_not_confirmed: '메일 인증이 끝나지 않았어요. 받은 메일의 링크를 눌러 주세요.',
  user_already_exists: '이미 가입된 이메일이에요. 로그인해 주세요.',
  email_exists: '이미 가입된 이메일이에요. 로그인해 주세요.',
  email_address_invalid: '사용할 수 없는 이메일이에요. 다른 이메일을 입력해 주세요.',
  weak_password: '더 어려운 비밀번호를 사용해 주세요.',
  same_password: '현재 비밀번호와 동일한 비밀번호로 변경할 수 없어요.',
  over_request_rate_limit: '요청이 너무 많아요. 잠시 후 다시 시도해 주세요.',
  over_email_send_rate_limit: '메일을 너무 많이 보냈어요. 잠시 후 다시 시도해 주세요.',
};

export function getAuthErrorMessage(code: string | undefined) {
  return AUTH_ERROR_MESSAGES[code ?? ''] ?? '문제가 생겼어요. 잠시 후 다시 시도해 주세요.';
}
