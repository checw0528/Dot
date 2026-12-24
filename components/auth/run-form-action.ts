import { unstable_rethrow } from 'next/navigation';

import type { ActionResult } from './types';

type FormAction = (prev: ActionResult | null, formData: FormData) => Promise<ActionResult>;

// 인터넷이 끊겨도 오류 화면으로 넘어가 입력한 내용을 잃지 않게 한다
export async function runFormAction(
  action: FormAction,
  prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  try {
    return await action(prev, formData);
  } catch (error) {
    unstable_rethrow(error); // redirect()도 오류로 전달되므로 화면 이동은 그대로 진행한다
    console.error('[runFormAction]', error);
    return { ok: false, message: '연결하지 못했어요. 인터넷 연결을 확인해 주세요.' };
  }
}
