import { MongoClient } from "mongodb";

// 개발 모드의 HMR에서 연결이 계속 새로 생기지 않도록 전역에 캐시한다.
// 접속 주소(URI)별로 캐시해서, .env.local이 바뀌면 새 주소로 다시 연결한다.
const globalForMongo = globalThis as unknown as {
  _mongoClientCache?: { uri: string; promise: Promise<MongoClient> };
};

export function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다. .env.local을 확인하세요.");
  }

  const cached = globalForMongo._mongoClientCache;
  if (cached?.uri === uri) return cached.promise;

  // 주소가 바뀌었다면 이전 연결은 닫는다
  cached?.promise.then((client) => client.close()).catch(() => {});

  const promise = new MongoClient(uri).connect().catch((error) => {
    // 실패한 연결을 캐시에 남기지 않아야 다음 요청에서 다시 시도한다 (예: 비밀번호 수정 후)
    if (globalForMongo._mongoClientCache?.promise === promise) {
      globalForMongo._mongoClientCache = undefined;
    }
    throw error;
  });
  globalForMongo._mongoClientCache = { uri, promise };
  return promise;
}

export async function getDb() {
  const client = await getMongoClient();
  return client.db(process.env.MONGODB_DB ?? "linknamu");
}
