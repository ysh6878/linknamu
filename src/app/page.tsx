import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

// wireframe.png 구성: 둥근 카드 안에 원형 프로필 사진 → 이름 → 한 줄 소개 → 링크 카드 세로 목록
export default function Home() {
  return (
    <main className="flex flex-1 items-start justify-center sm:items-center sm:px-6 sm:py-12">
      <section className="flex w-full max-w-md flex-col items-center bg-white px-6 py-14 sm:rounded-[2.5rem] sm:border-2 sm:border-neutral-900 sm:px-10 sm:py-16 sm:shadow-lg">
        <ProfileHeader name={profile.name} bio={profile.bio} imageUrl={profile.imageUrl} />

        <ul className="mt-8 flex w-full flex-col gap-4">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard {...link} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
