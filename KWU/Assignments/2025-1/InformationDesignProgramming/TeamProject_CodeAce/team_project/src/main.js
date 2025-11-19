// API Base URL
const API_BASE_URL = 'https://info.kwidea.com';
const ACCESS_CODE = 'iloveinfo2025';

// 전역 변수로 토큰 저장
let authToken = null;

/**
 * 로그인하여 JWT 토큰 발급받기
 * @returns {Promise<string>} access_token
 */
async function login() {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                access_code: ACCESS_CODE,
            }),
        });

        if (!response.ok) {
            throw new Error(`로그인 실패: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        authToken = data.access_token;
        console.log('로그인 성공! 토큰이 발급되었습니다.');
        return authToken;
    } catch (error) {
        console.error('로그인 중 오류 발생:', error);
        throw error;
    }
}

/**
 * 인증된 API 요청 보내기
 * @param {string} endpoint - API 엔드포인트 경로
 * @param {Object} params - 쿼리 파라미터
 * @returns {Promise<Object>} API 응답 데이터
 */
async function fetchAPI(endpoint, params = {}) {
    // 토큰이 없으면 먼저 로그인
    if (!authToken) {
        await login();
    }

    // 쿼리 파라미터 생성
    const queryString = new URLSearchParams(params).toString();
    const url = queryString 
        ? `${API_BASE_URL}${endpoint}?${queryString}`
        : `${API_BASE_URL}${endpoint}`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${authToken}`,
            },
        });

        if (!response.ok) {
            // 401 에러면 토큰이 만료되었을 수 있으므로 재로그인 시도
            if (response.status === 401) {
                console.log('토큰이 만료되었습니다. 재로그인 시도 중...');
                await login();
                // 재로그인 후 다시 요청
                return fetchAPI(endpoint, params);
            }
            throw new Error(`API 요청 실패: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('API 요청 중 오류 발생:', error);
        throw error;
    }
}

// ==================== Article API ====================

/**
 * 뉴스 기사 조회
 * @param {Object} options - 필터 옵션
 * @param {string} options.start_date - 시작 날짜 (YYYY-MM-DD)
 * @param {string} options.end_date - 종료 날짜 (YYYY-MM-DD)
 * @param {string} options.keyword - 검색 키워드
 * @param {string} options.media - 언론사명
 * @param {number} options.limit - 결과 개수 제한 (1-1000)
 * @param {number} options.offset - 페이지네이션 오프셋
 * @param {string} options.sort - 정렬 순서 (asc/desc)
 * @returns {Promise<Object>} 기사 데이터
 */
async function getArticles(options = {}) {
    return fetchAPI('/api/article', options);
}

// ==================== Emotion API ====================

/**
 * 감정 분류 건수 조회
 * @param {string} start_date - 시작 날짜 (YYYY-MM-DD)
 * @param {string} end_date - 종료 날짜 (YYYY-MM-DD)
 * @returns {Promise<Object>} 감정 건수 데이터
 */
async function getEmotionCount(start_date, end_date) {
    return fetchAPI('/api/emotion/count', { start_date, end_date });
}

/**
 * 감정 비율 조회 (일 단위 상대 비율)
 * @param {string} start_date - 시작 날짜 (YYYY-MM-DD)
 * @param {string} end_date - 종료 날짜 (YYYY-MM-DD)
 * @returns {Promise<Object>} 감정 비율 데이터
 */
async function getEmotionRatio(start_date, end_date) {
    return fetchAPI('/api/emotion/ratio', { start_date, end_date });
}

/**
 * 감정 스무딩 데이터 조회
 * @param {string} start_date - 시작 날짜 (YYYY-MM-DD)
 * @param {string} end_date - 종료 날짜 (YYYY-MM-DD)
 * @returns {Promise<Object>} 감정 스무딩 데이터
 */
async function getEmotionSmoothing(start_date, end_date) {
    return fetchAPI('/api/emotion/smoothing', { start_date, end_date });
}

// ==================== Topic API ====================

/**
 * 토픽 분류 건수 조회
 * @param {string} start_date - 시작 날짜 (YYYY-MM-DD)
 * @param {string} end_date - 종료 날짜 (YYYY-MM-DD)
 * @returns {Promise<Object>} 토픽 건수 데이터
 */
async function getTopicCount(start_date, end_date) {
    return fetchAPI('/api/topic/count', { start_date, end_date });
}

/**
 * 토픽 비율 조회
 * @param {string} start_date - 시작 날짜 (YYYY-MM-DD)
 * @param {string} end_date - 종료 날짜 (YYYY-MM-DD)
 * @returns {Promise<Object>} 토픽 비율 데이터
 */
async function getTopicRatio(start_date, end_date) {
    return fetchAPI('/api/topic/ratio', { start_date, end_date });
}

/**
 * 토픽 스무딩 데이터 조회
 * @param {string} start_date - 시작 날짜 (YYYY-MM-DD)
 * @param {string} end_date - 종료 날짜 (YYYY-MM-DD)
 * @returns {Promise<Object>} 토픽 스무딩 데이터
 */
async function getTopicSmoothing(start_date, end_date) {
    return fetchAPI('/api/topic/smoothing', { start_date, end_date });
}

/**
 * 전체 토픽 분류 결과 조회
 * @returns {Promise<Object>} 토픽 결과 데이터
 */
async function getTopicResult() {
    return fetchAPI('/api/topic/result');
}

/**
 * 서브토픽 조회 (주 단위 토픽모델링)
 * @param {number} week - 주 번호
 * @returns {Promise<Object>} 서브토픽 데이터
 */
async function getSubtopic(week) {
    return fetchAPI('/api/topic/subtopic', { week });
}

// ==================== Correlation API ====================

/**
 * 토픽과 감정 간의 상관관계 조회
 * @returns {Promise<Object>} 상관관계 데이터
 */
async function getCorrelation() {
    return fetchAPI('/api/correlation');
}

// ==================== 사용 예제 ====================

/**
 * API 사용 예제
 */
async function example() {
    try {
        console.log('=== API 사용 예제 시작 ===\n');

        // 1. 감정 데이터 조회
        console.log('1. 감정 건수 조회 중...');
        const emotionData = await getEmotionCount('2024-07-25', '2024-07-30');
        console.log('감정 데이터:', emotionData);
        console.log('');

        // 2. 토픽 데이터 조회
        console.log('2. 토픽 건수 조회 중...');
        const topicData = await getTopicCount('2024-07-25', '2024-07-30');
        console.log('토픽 데이터:', topicData);
        console.log('');

        // 3. 기사 검색
        console.log('3. 기사 검색 중...');
        const articles = await getArticles({
            keyword: '티몬',
            limit: 10,
            sort: 'desc'
        });
        console.log('기사 데이터:', articles);
        console.log('');

        // 4. 상관관계 조회
        console.log('4. 상관관계 조회 중...');
        const correlation = await getCorrelation();
        console.log('상관관계 데이터:', correlation);

        console.log('\n=== API 사용 예제 완료 ===');
    } catch (error) {
        console.error('예제 실행 중 오류:', error);
    }
}

// ==================== UI 관련 코드 ====================

// CSS 파일 import
import './style.css';

// DOM 요소 참조
let startDateInput, endDateInput, keywordInput, limitInput;
let loadingElement, resultsTitle, resultsContent, copyBtn;

/**
 * 로딩 상태 표시/숨김
 */
function showLoading(show = true) {
    if (loadingElement) {
        loadingElement.style.display = show ? 'block' : 'none';
    }
}

/**
 * 결과 표시
 */
function displayResults(data, title = '결과') {
    if (!resultsContent || !resultsTitle) return;

    resultsTitle.textContent = title;
    resultsContent.textContent = JSON.stringify(data, null, 2);
    
    if (copyBtn) {
        copyBtn.style.display = 'inline-block';
    }
}

/**
 * 에러 표시
 */
function displayError(error) {
    if (!resultsContent || !resultsTitle) return;

    resultsTitle.textContent = '❌ 오류 발생';
    resultsContent.innerHTML = `<span class="error-message">${error.message}</span>`;
    
    if (copyBtn) {
        copyBtn.style.display = 'none';
    }
}

/**
 * API 호출 핸들러
 */
async function handleAPICall(apiType) {
    const startDate = startDateInput?.value;
    const endDate = endDateInput?.value;
    const keyword = keywordInput?.value;
    const limit = limitInput?.value || 10;

    showLoading(true);

    try {
        let data;
        let title = '';

        switch (apiType) {
            case 'emotion-count':
                data = await getEmotionCount(startDate, endDate);
                title = `😊 감정 건수 (${startDate} ~ ${endDate})`;
                break;

            case 'emotion-ratio':
                data = await getEmotionRatio(startDate, endDate);
                title = `📈 감정 비율 (${startDate} ~ ${endDate})`;
                break;

            case 'emotion-smoothing':
                data = await getEmotionSmoothing(startDate, endDate);
                title = `📉 감정 스무딩 (${startDate} ~ ${endDate})`;
                break;

            case 'topic-count':
                data = await getTopicCount(startDate, endDate);
                title = `📝 토픽 건수 (${startDate} ~ ${endDate})`;
                break;

            case 'topic-ratio':
                data = await getTopicRatio(startDate, endDate);
                title = `📊 토픽 비율 (${startDate} ~ ${endDate})`;
                break;

            case 'topic-smoothing':
                data = await getTopicSmoothing(startDate, endDate);
                title = `📉 토픽 스무딩 (${startDate} ~ ${endDate})`;
                break;

            case 'topic-result':
                data = await getTopicResult();
                title = '📋 토픽 결과';
                break;

            case 'correlation':
                data = await getCorrelation();
                title = '🔗 상관관계';
                break;

            case 'articles':
                if (!keyword) {
                    throw new Error('검색 키워드를 입력해주세요.');
                }
                data = await getArticles({
                    keyword: keyword,
                    limit: parseInt(limit),
                    sort: 'desc'
                });
                title = `📰 기사 검색: "${keyword}" (최대 ${limit}개)`;
                break;

            default:
                throw new Error('알 수 없는 API 타입입니다.');
        }

        displayResults(data, title);
        console.log(`${title} 조회 완료:`, data);
    } catch (error) {
        console.error('API 호출 오류:', error);
        displayError(error);
    } finally {
        showLoading(false);
    }
}

/**
 * 클립보드에 복사
 */
function copyToClipboard() {
    if (!resultsContent) return;

    const text = resultsContent.textContent;
    navigator.clipboard.writeText(text)
        .then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = '✅ 복사됨!';
            setTimeout(() => {
                copyBtn.textContent = originalText;
            }, 2000);
        })
        .catch(err => {
            console.error('복사 실패:', err);
            alert('복사에 실패했습니다.');
        });
}

/**
 * 이벤트 리스너 등록
 */
function initializeEventListeners() {
    // DOM 요소 가져오기
    startDateInput = document.getElementById('start-date');
    endDateInput = document.getElementById('end-date');
    keywordInput = document.getElementById('keyword');
    limitInput = document.getElementById('limit');
    loadingElement = document.getElementById('loading');
    resultsTitle = document.getElementById('results-title');
    resultsContent = document.getElementById('results-content');
    copyBtn = document.getElementById('copy-btn');

    // API 버튼 클릭 이벤트
    const apiButtons = document.querySelectorAll('.api-btn');
    apiButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const apiType = e.currentTarget.getAttribute('data-api');
            handleAPICall(apiType);
        });
    });

    // 복사 버튼 클릭 이벤트
    if (copyBtn) {
        copyBtn.addEventListener('click', copyToClipboard);
    }

    // 키워드 입력 시 Enter 키로 검색
    if (keywordInput) {
        keywordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleAPICall('articles');
            }
        });
    }

    console.log('🚀 API 데이터 뷰어가 준비되었습니다!');
    console.log('API 버튼을 클릭하여 데이터를 조회하세요.');
}

// DOM이 로드되면 이벤트 리스너 초기화
document.addEventListener('DOMContentLoaded', initializeEventListeners);

// 함수들을 전역으로 export (모듈 환경에서 사용 가능)
export {
    login,
    fetchAPI,
    getArticles,
    getEmotionCount,
    getEmotionRatio,
    getEmotionSmoothing,
    getTopicCount,
    getTopicRatio,
    getTopicSmoothing,
    getTopicResult,
    getSubtopic,
    getCorrelation,
    example,
    handleAPICall
};

