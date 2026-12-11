import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  imageUrl: string;
};

export default function ProfileHeader({ name, bio, imageUrl }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 아래로 떨어지는 따뜻한 그림자로 살짝 떠 있는 느낌 */}
      <div className="rounded-full bg-gradient-to-b from-white to-orange-100 p-1.5 shadow-[0_18px_40px_-12px_rgb(190_110_60/0.45),0_4px_10px_-4px_rgb(190_110_60/0.25)]">
        <Image
          src={imageUrl}
          alt={`${name} 프로필 사진`}
          width={128}
          height={128}
          priority
          unoptimized={imageUrl.endsWith(".svg")}
          className="h-32 w-32 rounded-full object-cover"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-stone-500">{bio}</p>
    </header>
  );
}
