import { MongoClient } from "mongodb";

// MongoDB 접속을 한 번만 열어 두고 재사용합니다.
// 개발 서버는 파일을 고칠 때마다 모듈을 다시 불러오므로,
// 전역 변수에 보관하지 않으면 접속이 계속 새로 쌓입니다.

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경변수가 설정되지 않았습니다. (.env.local 확인)");
  }

  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect();
  }
  return globalForMongo._mongoClientPromise;
}

export async function getClicksCollection() {
  const client = await getClientPromise();
  // 문서 모양: { _id: "github", count: 194 }
  return client.db("linktree").collection<{ _id: string; count: number }>("clicks");
}
