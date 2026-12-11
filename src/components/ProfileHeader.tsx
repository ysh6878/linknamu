import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  imageUrl: string;
};

export default function ProfileHeader({ name, bio, imageUrl }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={imageUrl}
        alt={`${name} 프로필 사진`}
        width={160}
        height={160}
        priority
        unoptimized={imageUrl.endsWith(".svg")}
        className="h-40 w-40 rounded-full object-cover ring-4 ring-white shadow-md"
      />
      <h1 className="mt-6 text-2xl font-bold">{name}</h1>
      <p className="mt-2 text-base text-neutral-600">{bio}</p>
    </header>
  );
}
