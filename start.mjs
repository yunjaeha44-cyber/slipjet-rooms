// 친구 호스팅(dsgo.today)에 맞춘 설정. 비밀 값은 여기에 적지 않고 호스팅의 환경 변수(HOME_KEY)에 넣는다.
process.env.HOST??='0.0.0.0';
process.env.PORT??='3000';
process.env.EDGE??='cloudflare';   // 접속한 사람의 주소를 Cloudflare가 적어 준 칸에서 읽는다. 한 사람이 자리를 다 차지하지 못하게 할 때만 쓰고 기록하지 않는다
process.env.GRACE??='0';           // 끄라는 말을 들으면 경기를 기다리지 않고 바로 예비 서버로 옮긴다
await import('./rooms.mjs');
