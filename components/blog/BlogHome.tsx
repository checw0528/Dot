import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Eye, SquarePen } from 'lucide-react';

import { getPublicImageUrl } from '@/lib/public-image';
import { ROUTES } from '@/lib/routes';

import { BlogNav } from './BlogNav';
import { ContactCard } from './ContactCard';
import { BannerIcon, LinkIcon, SkillIcon } from './icons';
import { ProjectCarousel } from './ProjectCarousel';
import { VisitorBanner } from './VisitorBanner';

import type { BlogOwner, Work } from './queries';
import type { BlogProfile } from './schemas';

type BlogHomeProps = {
  owner: BlogOwner;
  profile: BlogProfile;
  works: Work[];
  isVisitorView: boolean;
};

export function BlogHome({ owner, profile, works, isVisitorView }: BlogHomeProps) {
  const blogHref = ROUTES.blog(owner.nickname);
  const canEdit = owner.canManage && !isVisitorView;
  const hasNamecard = Boolean(
    profile.namecardImagePath ||
    profile.namecardName ||
    profile.namecardHandle ||
    profile.namecardEducation ||
    profile.namecardTargetJob ||
    profile.careers.length ||
    profile.externalLinks.length,
  );
  const sections = [
    { id: 'intro', label: '소개', isShown: true },
    { id: 'profile', label: '프로필', isShown: hasNamecard || profile.skillGroups.length > 0 },
    { id: 'projects', label: '프로젝트', isShown: true },
    { id: 'contact', label: '연락하기', isShown: profile.contactEmail !== '' },
  ].filter((section) => section.isShown);

  return (
    <>
      {isVisitorView && <VisitorBanner href={blogHref} />}
      <div className="dtb-wrap">
        <BlogNav backHref={ROUTES.home} backLabel="메인페이지" sections={sections} />
        {canEdit && (
          <div className="dtb-right">
            {owner.isMine && (
              <Link
                className="dtb-line"
                href={`${blogHref}?view=visitor`}
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
              >
                <Eye /> 방문자 시점 보기
              </Link>
            )}
            <Link
              className="dtb-purple"
              href={`${blogHref}?mode=edit`}
              style={{ display: 'flex', gap: 6 }}
            >
              <SquarePen /> 수정
            </Link>
          </div>
        )}
        {owner.bannerPath && (
          <div className="dtb-cover">
            <Image
              src={getPublicImageUrl(owner.bannerPath)}
              alt=""
              fill
              sizes="1204px"
              style={{ objectFit: 'cover' }}
            />
            <BannerIcon name={owner.bannerIcon} />
          </div>
        )}
        <section className="dtb-hero" id="intro">
          <h1>{profile.headline || `${owner.nickname}의 블로그`}</h1>
          {profile.introduction && <p>{profile.introduction}</p>}
        </section>

        {(hasNamecard || profile.skillGroups.length > 0) && (
          <h2 className="dtb-big" id="profile">
            ABOUT ME
          </h2>
        )}
        {hasNamecard && (
          <div className="dtb-card dtb-profile">
            {profile.namecardImagePath && (
              <Image
                src={getPublicImageUrl(profile.namecardImagePath)}
                alt={profile.namecardName || owner.nickname}
                width={292}
                height={365}
              />
            )}
            <div className="dtb-info">
              <h2>
                {profile.namecardName} <small>{profile.namecardHandle}</small>
              </h2>
              {(profile.namecardEducation || profile.namecardTargetJob) && (
                <div className="dtb-two">
                  {profile.namecardEducation && (
                    <div>
                      <h3>학력 · 학과</h3>
                      <small>{profile.namecardEducation}</small>
                    </div>
                  )}
                  {profile.namecardTargetJob && (
                    <div>
                      <h3>희망 직무 · 지망</h3>
                      <small>{profile.namecardTargetJob}</small>
                    </div>
                  )}
                </div>
              )}
              {profile.careers.length > 0 && (
                <>
                  <h3>주요 이력</h3>
                  <ul className="dtb-hist">
                    {profile.careers.map((career) => (
                      <li key={`${career.period}-${career.content}`}>
                        <small>{career.period}</small>
                        {career.content}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {profile.externalLinks.length > 0 && (
                <div className="dtb-chips">
                  {profile.externalLinks.map((link) => (
                    <a
                      key={`${link.label}-${link.url}`}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <LinkIcon url={link.url} />
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        {profile.skillGroups.length > 0 && (
          <div className="dtb-card">
            <h2>SKILLS</h2>
            {profile.skillGroups.map((group) => (
              <div className="dtb-skill" key={group.group}>
                {group.group}
                <div>
                  {group.skills.map((skill) => (
                    <span key={skill} title={skill}>
                      <SkillIcon name={skill} />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="dtb-ph" id="projects">
          <h2 className="dtb-big">PROJECTS</h2>
          <Link
            className="dtb-line"
            href={`${ROUTES.portfolio(owner.nickname)}${isVisitorView ? '?view=visitor' : ''}`}
          >
            포트폴리오 전체 보러가기 <ArrowRight style={{ display: 'inline' }} />
          </Link>
        </div>
        <ProjectCarousel works={works} />
        {profile.contactEmail && (
          <ContactCard email={profile.contactEmail} message={profile.contactMessage} />
        )}
      </div>
    </>
  );
}
