# YouTube 키워드 분석

키워드를 입력하면 해당 키워드로 검색된 최근 영상 중 **구독자 수 대비 조회수가 100% 이상**(조회수 ≥ 구독자수)인 영상을 찾아 업로드 날짜, 댓글 수와 함께 보여주는 개인용 분석 도구입니다.

## API 키 발급

1. [Google Cloud Console](https://console.cloud.google.com/)에서 프로젝트를 생성하거나 기존 프로젝트를 선택합니다.
2. `API 및 서비스 > 라이브러리`에서 "YouTube Data API v3"를 검색해 활성화(Enable)합니다.
3. `API 및 서비스 > 사용자 인증 정보`에서 `사용자 인증 정보 만들기 > API 키`로 키를 생성합니다.
4. (권장) 키를 제한합니다: 애플리케이션 제한은 로컬 전용이면 없음, API 제한은 "YouTube Data API v3"로 한정합니다.

## 설정 및 실행

```bash
cp .env.example .env
# .env 파일을 열어 VITE_YOUTUBE_API_KEY= 뒤에 발급받은 키를 붙여넣으세요.

npm install
npm run dev
```

## 참고사항

- 이 앱은 브라우저에서 YouTube Data API를 직접 호출합니다(별도 백엔드 없음). 개인/로컬 사용을 전제로 하며, API 키가 브라우저 네트워크 탭에 노출됩니다.
- 검색 1회당 약 100 쿼터 유닛을 소모합니다(YouTube Data API 기본 일일 쿼터는 10,000 유닛 ≈ 하루 약 100회 검색).
- 한 번 검색 시 최신 영상 최대 50개까지 분석합니다.
