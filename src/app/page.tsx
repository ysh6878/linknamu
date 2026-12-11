import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

// wireframe.png 구성: 둥근 카드 안에 원형 프로필 사진 → 이름 → 한 줄 소개 → 링크 카드 세로 목록
export default function Home() {
  return (
    <main className="flex flex-1 items-start justify-center sm:items-center sm:px-6 sm:py-16">
      <section className="flex w-full max-w-md flex-col items-center px-8 pt-16 pb-16 sm:rounded-[2.5rem] sm:border sm:border-white/80 sm:bg-white/45 sm:px-12 sm:py-16 sm:shadow-[0_30px_80px_-30px_rgb(180_110_70/0.35)] sm:backdrop-blur-xl">
        <ProfileHeader name={profile.name} bio={profile.bio} imageUrl={profile.imageUrl} />

        <ul className="mt-12 flex w-full flex-col gap-4">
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
