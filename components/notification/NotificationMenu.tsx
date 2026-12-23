'use client';

import { clsx } from 'clsx';
import {
  CalendarClock,
  CheckCheck,
  CornerDownRight,
  Heart,
  MessageCircle,
  TriangleAlert,
} from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useId, useRef, useState, useTransition } from 'react';

import { formatRelative } from '@/lib/date';

import {
  markAllNotificationsRead,
  markNotificationRead,
  refreshNotifications,
} from './actions';
import { BellIcon } from './BellIcon';
import type { NotificationItem, NotificationType } from './types';

type NotificationMenuProps = {
  initialItems: NotificationItem[];
  initialUnreadCount: number;
  isAdminHeader?: boolean; // 관리자 헤더는 종 위치가 달라서 간격과 알림 창 위치를 따로 맞춘다
};

function NotificationIcon({ type }: { type: NotificationType }) {
  switch (type) {
    case 'like':
      return <Heart className="size-4 shrink-0 text-(--point-error)" />;
    case 'reply':
      return <CornerDownRight className="size-4 shrink-0 text-(--point-purple-dark)" />;
    case 'schedule_d3':
    case 'schedule_d1':
      return <CalendarClock className="size-4 shrink-0 text-(--point-functional)" />;
    default:
      return <MessageCircle className="size-4 shrink-0 text-(--text-default)" />;
  }
}

function getTypeLabel(type: NotificationType) {
  switch (type) {
    case 'like':
      return '좋아요';
    case 'reply':
      return '답글';
    case 'schedule_d3':
      return '일정 D-3';
    case 'schedule_d1':
      return '일정 D-1';
    default:
      return '댓글';
  }
}

export function NotificationMenu({
  initialItems,
  initialUnreadCount,
  isAdminHeader = false,
}: NotificationMenuProps) {
  const router = useRouter();
  const pathname = usePathname();
  const panelId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const requestSeqRef = useRef(0);

  const [openedPathname, setOpenedPathname] = useState<string | null>(null);
  const [override, setOverride] = useState<{
    baseItems: NotificationItem[];
    baseUnread: number;
    items: NotificationItem[];
    unreadCount: number;
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [toastError, setToastError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isPending, startTransition] = useTransition();

  const isOpen = openedPathname === pathname;
  const hasValidOverride =
    override !== null &&
    override.baseItems === initialItems &&
    override.baseUnread === initialUnreadCount;
  const items = hasValidOverride ? override.items : initialItems;
  const unreadCount = hasValidOverride ? override.unreadCount : initialUnreadCount;

  const updateNotifications = (nextItems: NotificationItem[], nextUnread: number) => {
    setOverride({
      baseItems: initialItems,
      baseUnread: initialUnreadCount,
      items: nextItems,
      unreadCount: nextUnread,
    });
  };

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenedPathname(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenedPathname(null);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!toastError) return;
    const timer = setTimeout(() => {
      setToastError(null);
    }, 3500);
    return () => {
      clearTimeout(timer);
    };
  }, [toastError]);

  const handleToggle = () => {
    const nextOpen = !isOpen;
    setOpenedPathname(nextOpen ? pathname : null);
    setErrorMessage(null);

    if (nextOpen) {
      const seq = ++requestSeqRef.current;
      setIsRefreshing(true);
      void refreshNotifications()
        .then((res) => {
          if (requestSeqRef.current !== seq) return;
          if (res.ok) {
            updateNotifications(res.items, res.unreadCount);
          } else {
            setErrorMessage(res.message);
          }
        })
        .catch(() => {
          if (requestSeqRef.current !== seq) return;
          setErrorMessage('알림을 불러오지 못했어요. 네트워크를 확인해 주세요.');
        })
        .finally(() => {
          if (requestSeqRef.current === seq) {
            setIsRefreshing(false);
          }
        });
    }
  };

  const handleItemClick = (item: NotificationItem) => {
    setErrorMessage(null);
    setToastError(null);
    const prevItems = items;
    const prevUnread = unreadCount;
    const seq = ++requestSeqRef.current;

    if (!item.isRead) {
      const nextItems = items.map((entry) =>
        entry.id === item.id ? { ...entry, isRead: true } : entry,
      );
      updateNotifications(nextItems, Math.max(0, unreadCount - 1));
    }

    setOpenedPathname(null);

    startTransition(async () => {
      if (!item.isRead) {
        try {
          const res = await markNotificationRead(item.id);
          if (!res.ok) {
            if (requestSeqRef.current === seq) {
              updateNotifications(prevItems, prevUnread);
            }
            setToastError(res.message);
          }
        } catch {
          if (requestSeqRef.current === seq) {
            updateNotifications(prevItems, prevUnread);
          }
          setToastError('알림을 읽음 처리하지 못했어요. 네트워크를 확인해 주세요.');
        }
      }
      if (item.href) {
        router.push(item.href);
      }
    });
  };

  const handleMarkAllRead = () => {
    if (unreadCount === 0 || isPending) return;
    setErrorMessage(null);
    setToastError(null);
    const prevItems = items;
    const prevUnread = unreadCount;
    const seq = ++requestSeqRef.current;

    updateNotifications(
      items.map((entry) => ({ ...entry, isRead: true })),
      0,
    );

    startTransition(async () => {
      try {
        const res = await markAllNotificationsRead();
        if (!res.ok) {
          if (requestSeqRef.current === seq) {
            updateNotifications(prevItems, prevUnread);
          }
          setErrorMessage(res.message);
        }
      } catch {
        if (requestSeqRef.current === seq) {
          updateNotifications(prevItems, prevUnread);
        }
        setErrorMessage('알림을 모두 읽음 처리하지 못했어요. 네트워크를 확인해 주세요.');
      }
    });
  };

  const badgeText = unreadCount > 99 ? '99+' : String(unreadCount);

  return (
    <div
      ref={containerRef}
      className={clsx('relative flex items-center', isAdminHeader && 'mr-3 shrink-0')}
    >
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-haspopup="dialog"
        aria-label={unreadCount > 0 ? `알림, 읽지 않은 알림 ${unreadCount}개` : '알림'}
        className="header__noti relative mr-2 flex cursor-pointer items-center justify-center"
      >
        <BellIcon className="size-full text-[#1A1C1B]" />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute -top-1 left-4 flex h-4.5 min-w-4.5 items-center justify-center rounded-(--radius-pill) bg-(--raw-noti) px-1 text-[10px] leading-none font-bold text-(--text-inverse)"
          >
            {badgeText}
          </span>
        )}
      </button>

      {isOpen && (
        <section
          id={panelId}
          role="dialog"
          aria-label="알림 목록"
          className={clsx(
            'absolute top-full right-0 z-50 mt-3 w-[min(calc(100vw-32px),360px)] overflow-hidden rounded-(--radius-md) border border-(--border-default) bg-(--bg-default) shadow-lg',
            isAdminHeader && 'max-md:fixed max-md:top-12 max-md:right-4', // 좁은 화면에서 왼쪽이 잘리지 않게
          )}
        >
          <header className="flex items-center justify-between border-b border-(--border-default) px-(--space-sm) py-3">
            <div className="flex items-center gap-2">
              <h2 className="text-(length:--fs-body) font-bold text-(--text-default)">알림</h2>
              {unreadCount > 0 && (
                <span className="rounded-(--radius-pill) bg-(--bg-sub) px-2 py-0.5 text-(length:--fs-caption) font-semibold text-(--raw-noti)">
                  안 읽음 {unreadCount}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleMarkAllRead}
              disabled={unreadCount === 0 || isPending}
              className="inline-flex cursor-pointer items-center gap-1 text-(length:--fs-caption) font-medium text-(--text-sub) hover:text-(--text-default) disabled:cursor-not-allowed disabled:opacity-40"
            >
              <CheckCheck className="size-3.5" />
              모두 읽음
            </button>
          </header>

          {errorMessage && (
            <p
              role="alert"
              className="border-b border-(--point-error) bg-(--point-error-bg) px-(--space-sm) py-2 text-(length:--fs-caption) text-(--point-error)"
            >
              {errorMessage}
            </p>
          )}

          <div className="max-h-96 overflow-y-auto">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-1 px-(--space-sm) py-10 text-center">
                <BellIcon className="size-6 text-(--text-muted)" />
                <p className="text-(length:--fs-body-sub) text-(--text-sub)">
                  {isRefreshing ? '알림을 불러오는 중이에요...' : '도착한 알림이 없어요.'}
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-(--border-default)">
                {items.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleItemClick(item)}
                      className={clsx(
                        'flex w-full cursor-pointer items-start gap-3 px-(--space-sm) py-3 text-left transition-colors hover:bg-(--bg-sub)',
                        item.isRead ? 'bg-(--bg-default)' : 'bg-(--bg-sub)/60',
                      )}
                    >
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-(--border-default) bg-(--bg-default)">
                        <NotificationIcon type={item.type} />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-(length:--fs-caption) font-semibold text-(--text-sub)">
                            {getTypeLabel(item.type)}
                            {item.actorNickname ? ` · ${item.actorNickname}` : ''}
                          </span>
                          <span className="shrink-0 text-(length:--fs-caption) text-(--text-muted)">
                            {formatRelative(item.createdAt)}
                          </span>
                        </span>

                        <span
                          className={clsx(
                            'mt-0.5 block text-(length:--fs-body-sub) leading-5',
                            item.isRead
                              ? 'font-normal text-(--text-sub)'
                              : 'font-semibold text-(--text-default)',
                          )}
                        >
                          {item.message}
                        </span>

                        {item.contextTitle && (
                          <span className="mt-1 block truncate text-(length:--fs-caption) text-(--text-muted)">
                            {item.contextTitle}
                          </span>
                        )}
                      </span>

                      {!item.isRead && (
                        <span
                          aria-label="읽지 않음"
                          className="mt-1.5 size-2 shrink-0 rounded-full bg-(--raw-noti)"
                        />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {toastError && (
        <p
          role="alert"
          className="fixed inset-x-(--space-md) bottom-(--space-lg) z-50 mx-auto flex max-w-137.5 items-center gap-2 rounded-(--radius-sm) border border-(--point-error) bg-(--point-error-bg) px-(--space-sm) py-3 text-(length:--fs-body-sub) text-(--point-error) shadow-md"
        >
          <TriangleAlert className="size-4 shrink-0" />
          <span>{toastError}</span>
        </p>
      )}
    </div>
  );
}
