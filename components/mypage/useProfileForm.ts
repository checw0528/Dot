import { startTransition, useActionState, useState } from 'react';
import { z } from 'zod';

import { removeProfileImage, uploadProfileImage } from './profile-image-storage';
import { profileSchema } from './schemas';
import { useProfileImage } from './useProfileImage';

import type { SubmitEvent } from 'react';
import type { ActionResult } from '@/components/auth/types';
import type { BannerIconId } from './schemas';
import type { ProfileFieldErrors, ProfileInfo } from './types';

const UPLOAD_FAILED = '사진을 올리지 못했어요. 잠시 후 다시 시도해 주세요.';

// 본인 화면과 관리자 화면이 같이 쓴다. 저장이 끝나고 다른 화면으로 옮기지 않으면 onSaved를 부른다
export function useProfileForm(
  profile: ProfileInfo,
  saveAction: (formData: FormData) => Promise<ActionResult>,
  onSaved?: () => void,
) {
  const [fieldErrors, setFieldErrors] = useState<ProfileFieldErrors>({});
  const [pickedIcon, setPickedIcon] = useState<BannerIconId | null>(null);
  const avatar = useProfileImage(profile.avatarUrl);
  const banner = useProfileImage(profile.bannerUrl);
  const [result, submitAction, isPending] = useActionState(saveProfile, null);

  const bannerIcon = pickedIcon ?? profile.bannerIcon;
  // 저장하지 않은 사진이나 아이콘이 있는지
  const hasImageChange =
    [avatar, banner].some(({ file, isReset }) => file !== null || isReset) ||
    bannerIcon !== profile.bannerIcon;
  const hasFieldError = Object.values(fieldErrors).some(Boolean);

  // 사진을 먼저 올리고, 올린 경로를 다른 정보와 함께 저장한다
  async function saveProfile(
    _prev: ActionResult | null,
    formData: FormData,
  ): Promise<ActionResult> {
    const uploadedPaths: string[] = [];

    for (const { kind, field } of [
      { kind: 'avatar', field: avatar },
      { kind: 'banner', field: banner },
    ] as const) {
      if (field.isReset) formData.set(`${kind}Path`, '');
      if (!field.file) continue;

      const path = await uploadProfileImage(profile.id, kind, field.file);
      if (!path) {
        await Promise.all(uploadedPaths.map(removeProfileImage));
        field.setError(UPLOAD_FAILED);
        return { ok: false, message: UPLOAD_FAILED };
      }
      uploadedPaths.push(path);
      formData.set(`${kind}Path`, path);
    }

    const nextResult = await saveAction(formData);
    if (nextResult.ok) {
      onSaved?.();
    } else {
      setFieldErrors(nextResult.fieldErrors ?? {});
      await Promise.all(uploadedPaths.map(removeProfileImage)); // 저장에 실패한 사진은 지운다
    }
    return nextResult;
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set('bannerIcon', bannerIcon);
    const parsed = profileSchema.safeParse(Object.fromEntries(formData));
    setFieldErrors(parsed.success ? {} : z.flattenError(parsed.error).fieldErrors);
    if (parsed.success) startTransition(() => submitAction(formData));
  };

  const handleFieldErrorChange = (name: string, messages: string[] | undefined) => {
    setFieldErrors((prev) => ({ ...prev, [name]: messages }));
  };

  let saveError: string | undefined;
  if (hasFieldError) saveError = '기본 정보의 입력값을 확인해 주세요.';
  else if (!isPending && result?.ok === false && !result.fieldErrors) saveError = result.message;

  return {
    avatar,
    banner,
    bannerIcon,
    fieldErrors,
    hasImageChange,
    isPending,
    saveError,
    handleSubmit,
    handleFieldErrorChange,
    handleIconSelect: setPickedIcon,
  };
}
