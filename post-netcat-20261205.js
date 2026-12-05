window.ANNNONG_POSTS = (window.ANNNONG_POSTS || []).filter(p => p.slug !== 'netcat');
window.ANNNONG_POSTS.push({
  "slug": "netcat",
  "category": "docs",
  "title": "Netcat을 활용한 TCP 연결 및 HTTP 요청 실습",
  "date": "2026-12-05",
  "excerpt": "Netcat을 이용해 테스트 서버에 연결하고 HTTP 요청을 직접 보내 웹페이지 응답을 확인한 실습 기록.",
  "tags": [
    "Netcat",
    "Kali Linux",
    "TCP",
    "HTTP"
  ],
  "type": "RESEARCH NOTE",
  "body": "## 0. 환경구성\n\nnetcat 깔려있나 확인 안 깔려 있으면 다운받기\n\n```bash\nnc -h\n```\n\n## 1. 대상과 연결하기\n\n```bash\nnc -nv 192.0.2.113 3001\n```\n\n// 테스트 서버에 주소와 포트번호를 입력하여 연결\n\n```text\n(UNKNOWN) [192.0.2.113] 3001 (?) open\n```\n\n//연결 성공시 메시지\n\n※ 공개용 글에서는 내부 IP를 예시 IP로 변경함.\n\n## 2. 직접적으로 데이터를 요청해서 받을 수 있음\n\n```bash\nprintf 'GET / HTTP/1.1\\r\\nHost: 192.0.2.113:3001\\r\\nConnection: close\\r\\n\\r\\n' | nc -nv 192.0.2.113 3001\n```\n\n//입력시 웹페이지 구성 소스페이지 확인\n\n## 3. 명령어 및 옵션 분석\n\n| 명령어 및 옵션 | 의미 |\n| --- | --- |\n| printf | 지정한 형식으로 문자열을 출력하는 리눅스 명령어 |\n| GET | 서버에 리소스를 요청하는 HTTP 메서드 |\n| / | 웹사이트의 최상위 URL 경로 |\n| HTTP/1.1 | 사용할 HTTP 프로토콜 버전 |\n| \\r | Carriage Return, 줄의 시작 위치로 이동 |\n| \\n | Line Feed, 줄바꿈 |\n| Host: | 요청할 웹사이트의 호스트 정보 |\n| 192.0.2.113:3001 | 서버 IP 주소와 포트 |\n| Connection: close | 응답을 받은 후 연결 종료 요청 |\n| \\r\\n\\r\\n | HTTP 헤더의 끝을 나타내는 빈 줄 |\n| 파이프 | 앞 명령어의 출력을 다음 명령어의 입력으로 전달 |\n| nc | Netcat 실행 |\n| -n | DNS 이름 조회 생략 |\n| -v | 상세 정보 출력 |\n| 192.0.2.113 | TCP 연결 대상 IP |\n| 3001 | TCP 연결 대상 포트 |\n\n## 4. 실습 후 느낀 점\n\n아직 지식이 부족해서 크게 인용할 방법을 모르겠다.",
  "publishedAt": "2026-12-05T08:15:21Z"
});
