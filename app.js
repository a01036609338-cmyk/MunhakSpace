// 온문학 (OnMunhak) - Single Page Application State & Logic

// ==========================================
// 1. Initial Mock Data
// ==========================================

const initialTutors = [
    {
        id: "tutor_1",
        name: "김민재",
        univ: "고려대학교",
        email: "minjae@korea.ac.kr",
        major: "국어국문학과 21학번",
        oneLiner: "수능 문학의 출제 원리를 꿰뚫는 분석적 정밀 과외",
        fee: 35000,
        method: "CSAT", // 수능
        verified: true,
        rating: 4.9,
        img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        career: "• 수능 국어 백분위 99% (문학 만점)\n• 안암 학원가 국어 클리닉 튜터 2년\n• 대치동 국어 조교 경력",
        curriculum: "• 1-4주차: 수능 현대시 독해 패턴 및 핵심 개념어 마스터\n• 5-8주차: 고전시가 필수 어휘 및 장르별 해석 공식\n• 9-12주차: 현대소설/고전소설 인물 관계도 작성을 통한 지문 독파",
        trialLesson: true,
        documentUploaded: "score_card_minjae.jpg"
    },
    {
        id: "tutor_2",
        name: "이예린",
        univ: "서울대학교",
        email: "yerin@snu.ac.kr",
        major: "국어교육과 22학번",
        oneLiner: "내신 문학 내공 100%! 꼼꼼하고 밀착된 개별 관리",
        fee: 45000,
        method: "GPA", // 내신
        verified: true,
        rating: 5.0,
        img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        career: "• 서울대학교 국어교육과 재학\n• 대일외고/서울고 등 주요 고교 내신 대비 전문 튜터\n• 교육대학교 멘토링 프로그램 우수 튜터 선정",
        curriculum: "• 1주차: 교과서 수록 필수 문학 작품 핵심 정리\n• 2주차: 갈래별 특징 분석 및 외적 준거 적용 연습\n• 3주차: 시험 출제 예상 서술형 문항 집중 대비\n• 4주차: 모의 평가 분석 및 약점 피드백",
        trialLesson: false,
        documentUploaded: "student_id_yerin.jpg"
    },
    {
        id: "tutor_3",
        name: "박성준",
        univ: "연세대학교",
        email: "sj.park@yonsei.ac.kr",
        major: "문헌정보학과 20학번",
        oneLiner: "취약점 맞춤형 원포인트 클리닉 & 1:1 주차별 집중 첨삭",
        fee: 30000,
        method: "BOTH", // 수능 + 내신
        verified: false,
        rating: 4.7,
        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        career: "• 연세대학교 재학\n• 고등학교 재수생 국어 과외 경력 1년\n• 문학 오답 노트 기반 취약 부분 분석 교정 전문",
        curriculum: "• 매주 취약한 문학 장르 1개씩 선정하여 1:1 클리닉 진행\n• 매시간 실전 모의고사 15문항 오답 소구 분석\n• 주차별 감상/분석 과제 제공 및 24시간 실시간 질의응답",
        trialLesson: true,
        documentUploaded: "score_card_park.jpg"
    }
];

const initialClassrooms = [
    {
        id: "class_1",
        studentId: "student_demo",
        studentName: "김지우",
        studentGrade: "고등학교 3학년",
        studentTargetGrade: "목표 1등급",
        tutorId: "tutor_1",
        tutorName: "김민재",
        messages: [
            { sender: "tutor_1", text: "반갑습니다 지우 학생! 앞으로 매주 문학 작품 분석 과제와 첨삭을 통해 실력을 확실히 키워봅시다.", time: "18:30" },
            { sender: "student_demo", text: "선생님 안녕하세요! 저는 현대시 해독이랑 보기 적용 문제가 많이 약해요. 잘 부탁드립니다!", time: "18:32" },
            { sender: "tutor_1", text: "네, 걱정 마세요. 1주차 과제 게시판에 김소월의 <진달래꽃> 작품 분석 과제를 올려두었으니 작성해서 제출해보세요. 꼼꼼히 첨삭해 드릴게요.", time: "18:35" }
        ],
        assignments: [
            {
                id: "assign_1",
                week: "1주차",
                title: "현대시 분석 - 김소월 <진달래꽃> 분석 및 감상평",
                date: "2026-06-20",
                status: "corrected", // submitted, corrected, not_submitted
                text: "김소월의 '진달래꽃'은 이별의 슬픔과 이를 극복하는 전통적인 한(恨)의 정서를 담은 작품입니다.\n\n1연의 '나 보기가 역겨워 가실 때에는 말없이 고이 보내 드리우리다'에서 화자는 떠나는 임에 대한 순종적 태도를 보입니다. 화자는 임을 사랑하기에 이별을 원망하기보다 수용하려 합니다.\n\n3연의 '영변에 약산 진달래꽃 아름 따다 가실 길에 뿌리우리다'에서 진달래꽃은 화자의 분신이자 임에 대한 축복의 행위를 상징하여, 역설적으로 깊은 사랑을 증폭시킵니다.\n\n마지막 연인 '나 보기가 역겨워 가실 때에는 죽어도 아니 눈물 흘리우리다'는 강한 슬픔의 억제를 뜻하는 애이불비의 정서로 볼 수 있습니다.",
                corrections: [
                    {
                        start: 35,
                        end: 86,
                        target: "나 보기가 역겨워 가실 때에는 말없이 고이 보내 드리우리다'에서 화자는 떠나는 임에 대한 순종적 태도를 보입니다.",
                        comment: "이 구절은 겉으로는 고이 보내주겠다고 말하고 있지만 속으로는 이별을 거부하는 강한 반어적 정서가 내포되어 있습니다. 단순한 순종이 아니라 '반어법(Irony)'의 사용을 명시하고, 이를 통해 슬픔이 극대화된다는 설명을 추가하면 훨씬 좋은 서술형 답안이 됩니다."
                    },
                    {
                        start: 139,
                        end: 184,
                        target: "영변에 약산 진달래꽃 아름 따다 가실 길에 뿌리우리다'에서 진달래꽃은 화자의 분신이자 임에 대한 축복의 행위를 상징하여",
                        comment: "축복의 행위를 일컫는 국어 문학의 전통적 용어인 '산화공덕(散花功德)'을 언급해 보세요. 불교적 전통 의식이나 향가(원왕생가 등)와의 연계성까지 덧붙인다면 고득점을 얻기 매우 좋습니다."
                    },
                    {
                        start: 220,
                        end: 269,
                        target: "나 보기가 역겨워 가실 때에는 죽어도 아니 눈물 흘리우리다'는 강한 슬픔의 억제를 뜻하는 애이불비의 정서",
                        comment: "네, 맞습니다. '애이불비(哀而不悲)'는 핵심 개념어입니다. 동시에 어순을 뒤집고 슬픔을 강조하는 '도치법'과 속마음과 반대로 말하는 '반어법'이 함께 결합된 수능 국어 단골 출제 구절이므로, 세세한 수사법 명칭을 다듬어서 작성하면 완벽합니다!"
                    }
                ]
            },
            {
                id: "assign_2",
                week: "2주차",
                title: "고전시가 분석 - 정철 <속미인곡> 화자의 태도 분석",
                date: "2026-06-25",
                status: "not_submitted",
                text: "",
                corrections: []
            }
        ]
    }
];

// ==========================================
// 2. Application State
// ==========================================

const state = {
    // Current logged-in user state
    user: null, // { role: 'student'|'tutor'|'admin', id: string, name: string, info: {...} }
    currentView: 'landing', // View router string
    viewParams: {},
    tutors: [...initialTutors],
    classrooms: [...initialClassrooms],
    counselingRequests: [],
    notifications: [],
    
    // UI temporary states
    selectedUnivFilter: 'all',
    selectedMethodFilter: 'all',
    maxFeeFilter: 50000,
    
    activeClassroomTab: 'chat', // 'chat' or 'assignments'
    activeClassroomId: 'class_1',
    activeAssignmentId: null,
    
    // Auth temp data
    tempUserType: 'student', // student / tutor
    tempSignupData: {},
    emailVerified: false,
    tempVerifyCode: null,
    uploadedDocName: ""
};

// ==========================================
// 3. Navigation & Routing System
// ==========================================

function navigate(view, params = {}) {
    state.currentView = view;
    state.viewParams = params;
    
    // Reset view specific scroll
    window.scrollTo(0, 0);
    render();
}

// Global active notification count helper
function getUnreadNotificationsCount() {
    return state.notifications.filter(n => !n.read).length;
}

// Render bottom navbar dynamically depending on user role
function getBottomNav(activeTab) {
    if (!state.user) return '';
    
    const unreadCount = getUnreadNotificationsCount();
    const badgeHtml = unreadCount > 0 ? `<div class="nav-badge-dot"></div>` : '';
    
    // Student Navbar
    if (state.user.role === 'student') {
        return `
            <div class="bottom-nav">
                <div class="nav-item ${activeTab === 'home' ? 'active' : ''}" onclick="navigate('home')">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <span>튜터 찾기</span>
                </div>
                <div class="nav-item ${activeTab === 'classroom' ? 'active' : ''}" onclick="goToMyClassroom()">
                    <i class="fa-solid fa-book-open"></i>
                    <span>클래스룸</span>
                </div>
                <div class="nav-item ${activeTab === 'notifications' ? 'active' : ''}" onclick="navigate('notifications')">
                    <i class="fa-solid fa-bell"></i>
                    <span>알림</span>
                    ${badgeHtml}
                </div>
                <div class="nav-item" onclick="logout()">
                    <i class="fa-solid fa-right-from-bracket"></i>
                    <span>로그아웃</span>
                </div>
            </div>
        `;
    }
    
    // Tutor Navbar
    if (state.user.role === 'tutor') {
        return `
            <div class="bottom-nav">
                <div class="nav-item ${activeTab === 'classroom' ? 'active' : ''}" onclick="goToMyClassroom()">
                    <i class="fa-solid fa-book-open"></i>
                    <span>클래스룸</span>
                </div>
                <div class="nav-item ${activeTab === 'notifications' ? 'active' : ''}" onclick="navigate('notifications')">
                    <i class="fa-solid fa-bell"></i>
                    <span>알림</span>
                    ${badgeHtml}
                </div>
                <div class="nav-item ${activeTab === 'admin' ? 'active' : ''}" onclick="navigate('admin')">
                    <i class="fa-solid fa-user-shield"></i>
                    <span>관리자용</span>
                </div>
                <div class="nav-item" onclick="logout()">
                    <i class="fa-solid fa-right-from-bracket"></i>
                    <span>로그아웃</span>
                </div>
            </div>
        `;
    }
    
    return '';
}

function goToMyClassroom() {
    if (state.classrooms.length > 0) {
        state.activeClassroomId = state.classrooms[0].id;
        navigate('classroom');
    } else {
        alert("현재 진행 중인 1:1 클래스룸이 없습니다. 튜터에게 상담을 먼저 신청해 보세요!");
        navigate('home');
    }
}

function logout() {
    state.user = null;
    state.tempSignupData = {};
    state.emailVerified = false;
    state.tempVerifyCode = null;
    state.uploadedDocName = "";
    navigate('landing');
}

// ==========================================
// 4. View Rendering Templates
// ==========================================

const views = {
    // 4.1 LANDING VIEW
    landing: () => `
        <div class="view view-no-nav" style="justify-content: center; align-items: center; min-height:100%;">
            <div class="logo-container text-center">
                <div class="logo-text">온<span class="logo-accent">문학</span></div>
                <p class="text-muted text-sm font-bold" style="letter-spacing: 0.1em; margin-top:0.25rem;">ON MUNHAK LITERATURE</p>
            </div>
            
            <p class="text-center text-muted m-b-3" style="font-size:0.95rem; line-height:1.6;">
                수능/내신 문학 전문 과외 매칭 및<br>게시판 기반의 1:1 온라인 첨삭 솔루션
            </p>
            
            <div style="width: 100%; max-width: 320px; display: flex; flex-direction: column; gap: 0.75rem;">
                <button class="btn btn-primary" onclick="navigate('signup-choice')">
                    회원가입으로 시작하기 <i class="fa-solid fa-user-plus"></i>
                </button>
                <div style="display:flex; gap:0.5rem; justify-content:center; align-items:center;" class="m-t-2">
                    <span class="text-xs text-muted">데모용 빠른 로그인:</span>
                    <button class="btn btn-outline btn-sm" onclick="demoLogin('student')">수험생</button>
                    <button class="btn btn-outline btn-sm" onclick="demoLogin('tutor')">대학생 튜터</button>
                </div>
            </div>
        </div>
    `,
    
    // 4.2 ROLE SELECTION CHOICE
    'signup-choice': () => `
        <div class="view view-no-nav">
            <div class="top-bar">
                <i class="fa-solid fa-chevron-left" style="cursor:pointer;" onclick="navigate('landing')"></i>
                <div class="top-bar-title">회원 유형 선택</div>
                <div style="width: 20px;"></div>
            </div>
            
            <h2 class="m-b-1">온문학에<br>어떻게 오셨나요?</h2>
            <p class="text-muted text-sm m-b-3">자신에게 알맞은 계정 유형을 선택해 주세요.</p>
            
            <div class="select-card-grid">
                <div class="select-card" id="card-student" onclick="selectSignupType('student')">
                    <i class="fa-solid fa-user-graduate"></i>
                    <div class="select-card-title">수험생 가입</div>
                    <div class="select-card-desc">문학 성적 향상 및 첨삭을 받으려는 학생</div>
                </div>
                <div class="select-card" id="card-tutor" onclick="selectSignupType('tutor')">
                    <i class="fa-solid fa-chalkboard-user"></i>
                    <div class="select-card-title">튜터 가입</div>
                    <div class="select-card-desc">성적 및 대학 인증 완료 후 지도를 할 튜터</div>
                </div>
            </div>
            
            <button class="btn btn-primary" onclick="proceedToSignupForm()">다음으로</button>
        </div>
    `,
    
    // 4.3 STUDENT SIGN UP FORM
    'signup-student': () => `
        <div class="view view-no-nav">
            <div class="top-bar">
                <i class="fa-solid fa-chevron-left" style="cursor:pointer;" onclick="navigate('signup-choice')"></i>
                <div class="top-bar-title">수험생 가입</div>
                <div style="width: 20px;"></div>
            </div>
            
            <h2 class="m-b-1">가입 양식을 작성해주세요</h2>
            <p class="text-muted text-sm m-b-3">간단한 학생 정보로 신속하게 매칭을 도와드릴게요.</p>
            
            <div style="margin-bottom: 1.5rem; background: var(--color-bg-card); padding: 1rem; border-radius: var(--radius-md); border: 1.5px solid var(--color-border);">
                <label style="display:flex; gap:0.5rem; cursor:pointer; align-items:center; font-size:0.875rem;">
                    <input type="checkbox" id="agree-terms" style="accent-color: var(--color-primary);">
                    <span>[필수] 온문학 개인정보 제공 및 매칭 이용 약관 동의</span>
                </label>
            </div>
            
            <div class="input-group">
                <label class="input-label">아이디 (이메일)</label>
                <input type="email" class="input-field" placeholder="example@email.com" id="student-email">
            </div>
            
            <div class="input-group">
                <label class="input-label">비밀번호</label>
                <input type="password" class="input-field" placeholder="비밀번호 입력" id="student-pw">
            </div>
            
            <div class="input-group">
                <label class="input-label">비밀번호 확인</label>
                <input type="password" class="input-field" placeholder="비밀번호 다시 입력" id="student-pw-confirm">
            </div>
            
            <div class="input-group">
                <label class="input-label">닉네임</label>
                <input type="text" class="input-field" placeholder="김온문" id="student-nick">
            </div>
            
            <div class="input-group">
                <label class="input-label">현재 학년</label>
                <select class="input-field" id="student-grade">
                    <option value="고등학교 1학년">고등학교 1학년</option>
                    <option value="고등학교 2학년">고등학교 2학년</option>
                    <option value="고등학교 3학년" selected>고등학교 3학년</option>
                    <option value="N수생">N수생</option>
                </select>
            </div>
            
            <div class="input-group">
                <label class="input-label">목표 수능 등급</label>
                <select class="input-field" id="student-target">
                    <option value="목표 1등급" selected>목표 1등급</option>
                    <option value="목표 2등급">목표 2등급</option>
                    <option value="목표 3등급">목표 3등급</option>
                    <option value="등급 무관">안정적인 등급 향상</option>
                </select>
            </div>
            
            <button class="btn btn-primary" onclick="submitStudentSignup()">가입 완료</button>
        </div>
    `,
    
    // 4.4 TUTOR SIGN UP FORM & WEBMAIL VERIFY
    'signup-tutor': () => `
        <div class="view view-no-nav">
            <div class="top-bar">
                <i class="fa-solid fa-chevron-left" style="cursor:pointer;" onclick="navigate('signup-choice')"></i>
                <div class="top-bar-title">대학생 튜터 가입</div>
                <div style="width: 20px;"></div>
            </div>
            
            <h2 class="m-b-1">튜터 기본 정보 등록</h2>
            <p class="text-muted text-sm m-b-3">안전한 대학메일 인증과 함께 프로필을 생성해 주세요.</p>
            
            <div class="input-group">
                <label class="input-label">이름</label>
                <input type="text" class="input-field" placeholder="홍길동" id="tutor-name">
            </div>
            
            <div class="input-group">
                <label class="input-label">로그인 이메일 (ID)</label>
                <input type="email" class="input-field" placeholder="tutor@gmail.com" id="tutor-login-email">
            </div>
            
            <div class="input-group">
                <label class="input-label">비밀번호</label>
                <input type="password" class="input-field" placeholder="비밀번호 설정" id="tutor-pw">
            </div>
            
            <!-- University Email Authentication -->
            <div class="input-group" style="border: 1px solid var(--color-border); padding: 1rem; border-radius: var(--radius-md); background: white;">
                <label class="input-label" style="color: var(--color-accent); font-weight:700;">대학 웹메일 인증 (명문대 인증)</label>
                <p class="text-muted text-xs m-b-2">예: id@korea.ac.kr, id@snu.ac.kr 등 대학메일만 입력 가능</p>
                <div style="display: flex; gap: 0.5rem; width: 100%;">
                    <input type="text" class="input-field" style="flex-grow:1;" placeholder="id@univ.ac.kr" id="tutor-webmail">
                    <button class="btn btn-outline btn-sm" onclick="sendTutorWebmail()" style="white-space:nowrap;">인증링크 전송</button>
                </div>
                
                ${state.emailVerified ? 
                    `<div class="m-t-2 text-xs" style="color:var(--color-success); font-weight:700;">
                        <i class="fa-solid fa-circle-check"></i> 메일 인증 완료!
                     </div>` : ''
                }
            </div>
            
            <!-- Document Attachment (CSAT Scoreboard / Student Card) -->
            <div class="input-group m-t-2" style="border: 1px solid var(--color-border); padding: 1rem; border-radius: var(--radius-md); background: white;">
                <label class="input-label">수능 성적표 / 학생증 이미지 업로드</label>
                <p class="text-muted text-xs m-b-2">검증된 배지를 획득하기 위해 필요한 인증서류를 업로드해 주세요.</p>
                <div style="display:flex; flex-direction:column; gap:0.5rem; align-items:center; border:2px dashed var(--color-border-active); padding: 1.25rem; border-radius: var(--radius-sm); text-align:center; width:100%; cursor:pointer;" onclick="document.getElementById('doc-upload-input').click()">
                    <i class="fa-solid fa-file-shield" style="font-size:1.75rem; color:var(--color-text-muted);"></i>
                    <span class="text-sm font-bold" id="upload-status-text">${state.uploadedDocName ? state.uploadedDocName : '클릭하여 성적표/학생증 업로드 (선택)'}</span>
                    <input type="file" id="doc-upload-input" style="display:none;" onchange="handleDocUpload(this)">
                </div>
            </div>
            
            <button class="btn btn-primary m-t-2" onclick="submitTutorSignup()">튜터 등록 및 인증 신청</button>
        </div>
    `,
    
    // 4.5 STUDENT MAIN: TUTOR SEARCH & FILTER
    home: () => {
        // Filter logic
        const filteredTutors = state.tutors.filter(tutor => {
            // Univ filter
            if (state.selectedUnivFilter !== 'all') {
                if (tutor.univ !== state.selectedUnivFilter) return false;
            }
            // Method filter
            if (state.selectedMethodFilter !== 'all') {
                if (tutor.method !== state.selectedMethodFilter && tutor.method !== 'BOTH') return false;
            }
            // Fee filter
            if (tutor.fee > state.maxFeeFilter) return false;
            
            return true;
        });

        const listHtml = filteredTutors.length > 0 ? 
            filteredTutors.map(t => `
                <div class="tutor-card" onclick="navigate('tutor-detail', { id: '${t.id}' })">
                    <div class="tutor-avatar-container">
                        <img src="${t.img}" class="tutor-avatar" alt="${t.name}">
                        ${t.verified ? `<div class="tutor-badge"><i class="fa-solid fa-check"></i></div>` : ''}
                    </div>
                    <div class="tutor-info">
                        <div class="tutor-header">
                            <span class="tutor-name">${t.name}</span>
                            <span class="tutor-univ">${t.univ}</span>
                        </div>
                        <p class="tutor-one-liner">"${t.oneLiner}"</p>
                        <div class="badge-tag-row">
                            ${t.verified ? `<span class="badge-tag badge-verified"><i class="fa-solid fa-shield"></i> 명문대/성적 인증</span>` : ''}
                            <span class="badge-tag badge-fee">1시간 ${t.fee.toLocaleString()}원</span>
                            <span class="badge-tag badge-fee">${t.method === 'CSAT' ? '수능형' : t.method === 'GPA' ? '내신형' : '종합형'}</span>
                        </div>
                    </div>
                </div>
            `).join('') :
            `<div class="text-center text-muted" style="padding: 3rem 0;">필터 조건에 부합하는 튜터가 없습니다.<br>필터를 재설정해 주세요.</div>`;

        return `
            <div class="view">
                <div class="top-bar">
                    <div class="logo-text" style="font-size: 1.5rem; margin:0;">온<span class="logo-accent">문학</span></div>
                    <div style="font-size:0.875rem; color:var(--color-text-main); font-weight:700;">
                        ${state.user.name} 학생 반가워요!
                    </div>
                </div>
                
                <h3 class="m-b-2">나의 문학 튜터 찾기</h3>
                
                <!-- Filter Section -->
                <div style="background-color: var(--color-bg-card); border-radius: var(--radius-lg); padding: 1.25rem; border: 1px solid var(--color-border); margin-bottom: 1.5rem;">
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:0.5rem; margin-bottom:1rem;">
                        <div class="input-group" style="margin-bottom:0;">
                            <label class="input-label">출신 대학교</label>
                            <select class="input-field" style="padding:0.5rem 0.75rem; font-size:0.875rem;" onchange="setFilter('univ', this.value)">
                                <option value="all" ${state.selectedUnivFilter === 'all' ? 'selected' : ''}>전체 대학교</option>
                                <option value="고려대학교" ${state.selectedUnivFilter === '고려대학교' ? 'selected' : ''}>고려대학교</option>
                                <option value="서울대학교" ${state.selectedUnivFilter === '서울대학교' ? 'selected' : ''}>서울대학교</option>
                                <option value="연세대학교" ${state.selectedUnivFilter === '연세대학교' ? 'selected' : ''}>연세대학교</option>
                            </select>
                        </div>
                        <div class="input-group" style="margin-bottom:0;">
                            <label class="input-label">과외 방식</label>
                            <select class="input-field" style="padding:0.5rem 0.75rem; font-size:0.875rem;" onchange="setFilter('method', this.value)">
                                <option value="all" ${state.selectedMethodFilter === 'all' ? 'selected' : ''}>전체 방식</option>
                                <option value="CSAT" ${state.selectedMethodFilter === 'CSAT' ? 'selected' : ''}>수능 문학 전문</option>
                                <option value="GPA" ${state.selectedMethodFilter === 'GPA' ? 'selected' : ''}>내신 문학 전문</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="input-group" style="margin-bottom:0;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <label class="input-label">희망 시간당 과외비 범위</label>
                            <span class="text-xs font-bold" id="fee-range-label">${state.maxFeeFilter.toLocaleString()}원 이하</span>
                        </div>
                        <input type="range" min="20000" max="50000" step="5000" value="${state.maxFeeFilter}" oninput="setFilter('fee', this.value)" style="accent-color:var(--color-primary); width:100%; cursor:pointer;">
                    </div>
                </div>
                
                <!-- Tutor Cards Container -->
                <div class="tutor-cards-list">
                    ${listHtml}
                </div>
                
                ${getBottomNav('home')}
            </div>
        `;
    },
    
    // 4.6 TUTOR DETAILED PROFILE
    'tutor-detail': () => {
        const tutor = state.tutors.find(t => t.id === state.viewParams.id);
        if (!tutor) return `<div>Tutor not found</div>`;
        
        return `
            <div class="view">
                <div class="top-bar">
                    <i class="fa-solid fa-chevron-left" style="cursor:pointer;" onclick="navigate('home')"></i>
                    <div class="top-bar-title">${tutor.name} 튜터 프로필</div>
                    <div style="width: 20px;"></div>
                </div>
                
                <div class="profile-hero">
                    <img src="${tutor.img}" class="profile-hero-avatar" alt="${tutor.name}">
                    <h2>${tutor.name}</h2>
                    <p class="text-accent text-sm font-bold" style="margin-top:0.25rem;">${tutor.univ} ${tutor.major}</p>
                    <p class="text-muted text-sm m-t-2" style="font-style:italic;">"${tutor.oneLiner}"</p>
                </div>
                
                <div class="profile-section">
                    <div class="profile-section-title">
                        <i class="fa-solid fa-award"></i> 인증 배지 및 신뢰도
                    </div>
                    <div style="display:flex; flex-direction:column; gap:0.5rem;">
                        <div class="flex-row">
                            ${tutor.verified ? 
                                `<span class="badge-tag badge-verified"><i class="fa-solid fa-circle-check"></i> 명문대 재학/성적 검증 완료</span>` : 
                                `<span class="badge-tag badge-fee" style="background:#FEF3C7; color:#D97706;"><i class="fa-solid fa-clock"></i> 서류 검증 심사중 (대학메일만 완료)</span>`
                            }
                        </div>
                        <div class="flex-row text-xs text-muted" style="margin-top:0.25rem;">
                            <span>만족도 <b>★ ${tutor.rating.toFixed(1)}</b></span> • 
                            <span>시범 과외 <b>${tutor.trialLesson ? '가능' : '불가능'}</b></span>
                        </div>
                    </div>
                </div>
                
                <div class="profile-section">
                    <div class="profile-section-title">
                        <i class="fa-solid fa-briefcase"></i> 튜터 경력 및 이력
                    </div>
                    <p class="profile-section-content">${tutor.career}</p>
                </div>
                
                <div class="profile-section">
                    <div class="profile-section-title">
                        <i class="fa-solid fa-graduation-cap"></i> 주차별 지도 커리큘럼
                    </div>
                    <p class="profile-section-content">${tutor.curriculum}</p>
                </div>
                
                <button class="btn btn-primary" onclick="openCounselingModal('${tutor.id}')">
                    상담 요청하기 <i class="fa-solid fa-paper-plane"></i>
                </button>
                
                ${getBottomNav('home')}
            </div>
        `;
    },
    
    // 4.7 1:1 CLASSROOM (CHAT & BOARD & CORRECTION)
    classroom: () => {
        const cls = state.classrooms.find(c => c.id === state.activeClassroomId);
        if (!cls) return `<div class="view text-center">진행 중인 클래스룸을 찾을 수 없습니다.</div>`;

        const otherPartyName = state.user.role === 'student' ? cls.tutorName : cls.studentName;
        
        let subViewHtml = '';
        
        if (state.activeClassroomTab === 'chat') {
            // Chatroom markup
            const messagesHtml = cls.messages.map(m => {
                const isSentByMe = m.sender === state.user.id;
                return `
                    <div class="message-bubble ${isSentByMe ? 'message-sent' : 'message-received'}">
                        <div>${m.text}</div>
                        <div class="message-time">${m.time}</div>
                    </div>
                `;
            }).join('');
            
            subViewHtml = `
                <div class="chat-container">
                    <div class="chat-messages" id="chat-msg-scroller">
                        ${messagesHtml}
                    </div>
                    <div class="chat-input-area">
                        <input type="text" class="chat-input" placeholder="메시지를 입력하세요..." id="chat-text-input" onkeypress="handleChatKeypress(event)">
                        <button class="chat-send-btn" onclick="sendMessage()"><i class="fa-solid fa-paper-plane"></i></button>
                    </div>
                </div>
            `;
            
            // Auto scroll down chat message box after render
            setTimeout(() => {
                const scroller = document.getElementById('chat-msg-scroller');
                if (scroller) scroller.scrollTop = scroller.scrollHeight;
            }, 50);
            
        } else {
            // Assignment list tab
            const assignmentsHtml = cls.assignments.map(a => {
                let badgeClass = 'status-not-submitted';
                let statusText = '미제출';
                
                if (a.status === 'submitted') {
                    badgeClass = 'status-submitted';
                    statusText = '첨삭 대기';
                } else if (a.status === 'corrected') {
                    badgeClass = 'status-corrected';
                    statusText = '첨삭 완료';
                }
                
                return `
                    <div class="assignment-card" onclick="openAssignmentDetail('${a.id}')">
                        <div class="assignment-header">
                            <span class="assignment-week">${a.week}</span>
                            <span class="assignment-status ${badgeClass}">${statusText}</span>
                        </div>
                        <div class="assignment-title">${a.title}</div>
                        <div class="assignment-date">마감일: ${a.date}</div>
                    </div>
                `;
            }).join('');
            
            subViewHtml = `
                <div class="assignment-list" style="padding: 1rem 1.5rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                        <h4 style="margin:0;">주차별 문학 과제 리스트</h4>
                        ${state.user.role === 'student' ? 
                            `<span class="text-xs text-muted">* 과제 카드를 눌러 제출해 보세요.</span>` : 
                            `<span class="text-xs text-muted">* 과제 카드를 눌러 첨삭해 보세요.</span>`
                        }
                    </div>
                    ${assignmentsHtml}
                </div>
            `;
        }

        return `
            <div class="view" style="padding: 0; padding-bottom: 5.5rem;">
                <div class="top-bar" style="padding: 1rem; margin-bottom:0; background: var(--color-bg-card);">
                    <div style="display:flex; align-items:center; gap:0.5rem;">
                        <i class="fa-solid fa-book-bookmark" style="color:var(--color-accent); font-size:1.25rem;"></i>
                        <span class="top-bar-title">${otherPartyName} 1:1 클래스룸</span>
                    </div>
                    ${state.user.role === 'student' ? 
                        `<span class="text-xs text-muted" style="background:#F1F5F9; padding:0.25rem 0.5rem; border-radius:4px;">수능형 문학</span>` : 
                        `<div style="font-size:0.75rem; font-weight:700; color:var(--color-accent); background:var(--color-accent-light); padding:0.25rem 0.5rem; border-radius:4px;">${cls.studentGrade} (${cls.studentTargetGrade})</div>`
                    }
                </div>
                
                <div class="classroom-tab-nav">
                    <div class="classroom-tab ${state.activeClassroomTab === 'chat' ? 'active' : ''}" onclick="setClassroomTab('chat')">
                        1:1 피드백 대화방
                    </div>
                    <div class="classroom-tab ${state.activeClassroomTab === 'assignments' ? 'active' : ''}" onclick="setClassroomTab('assignments')">
                        주차별 과제/첨삭방
                    </div>
                </div>
                
                <div style="flex-grow:1; overflow-y:auto; display:flex; flex-direction:column;">
                    ${subViewHtml}
                </div>
                
                ${getBottomNav('classroom')}
            </div>
        `;
    },
    
    // 4.8 ASSIGNMENT DETAILED CORRECTION PANEL (SPLIT-PANE DESIGN)
    'assignment-detail': () => {
        const cls = state.classrooms.find(c => c.id === state.activeClassroomId);
        const assign = cls.assignments.find(a => a.id === state.viewParams.id);
        
        let mainPaneHtml = '';
        
        if (assign.status === 'not_submitted') {
            if (state.user.role === 'student') {
                // Student submit form
                mainPaneHtml = `
                    <div style="display:flex; flex-direction:column; gap:1rem; height: 100%;">
                        <div class="input-group">
                            <label class="input-label">문학 작품 분석 및 감상평 제출</label>
                            <textarea class="input-field" id="submit-essay-text" rows="12" style="font-family:'Pretendard', sans-serif; resize:none; line-height:1.6;" placeholder="이곳에 문학 작품 분석 내용을 작성해 주세요..."></textarea>
                        </div>
                        <button class="btn btn-primary" onclick="submitAssignmentText('${assign.id}')">분석 과제 제출하기</button>
                    </div>
                `;
            } else {
                // Tutor waiting for student submission
                mainPaneHtml = `
                    <div style="text-align:center; padding: 4rem 1.5rem; background:white; border-radius:var(--radius-md); border:1px solid var(--color-border);">
                        <i class="fa-solid fa-clock-rotate-left" style="font-size:2.5rem; color:var(--color-text-muted); margin-bottom:1rem;"></i>
                        <h3>학생이 아직 과제를<br>제출하지 않았습니다</h3>
                        <p class="text-muted text-sm m-t-2">학생이 제출을 완료하면 첨삭 기능이 활성화됩니다.</p>
                    </div>
                `;
            }
        } else {
            // Dynamic highlights in text based on corrections
            let textWithHighlights = assign.text;
            
            // Build matching tags around string parts
            // Sort corrections backward to prevent index shifting
            const sortedCorrections = [...assign.corrections].sort((a, b) => b.start - a.start);
            
            sortedCorrections.forEach((c, idx) => {
                const targetText = c.target;
                const replaceText = `<span class="highlight-correction" id="highlight-${idx}" onclick="highlightCorrectionSelected(${idx})" onmouseover="highlightCorrectionSelected(${idx})">${targetText}</span>`;
                textWithHighlights = textWithHighlights.replace(targetText, replaceText);
            });
            
            // Sidebar display of comments
            const correctionsListHtml = assign.corrections.map((c, idx) => `
                <div class="feedback-bubble-card" id="feedback-card-${idx}" onmouseover="highlightCorrectionSelected(${idx})">
                    <div class="feedback-target">
                        <i class="fa-solid fa-marker"></i> 첨삭 위치 #${idx+1}
                    </div>
                    <div class="feedback-text">
                        <b>대상 내용:</b> <span style="font-style:italic; font-size:0.825rem; color:var(--color-text-muted);">"${c.target}"</span>
                        <div style="margin-top:0.5rem; border-top:1px solid var(--color-border); padding-top:0.5rem; line-height:1.5;">
                            ${c.comment}
                        </div>
                    </div>
                </div>
            `).join('');

            // Tutor panel for adding new corrections
            const tutorActionPanel = state.user.role === 'tutor' ? `
                <div class="correction-input-card">
                    <h5 class="m-b-1" style="color:var(--color-accent);"><i class="fa-solid fa-pen-nib"></i> 신규 첨삭 추가하기</h5>
                    <p class="text-muted text-xs m-b-2">학생의 글 내용 중 첨삭할 문장을 아래에 정확히 입력한 후 피드백을 작성해 주세요.</p>
                    
                    <div class="input-group">
                        <label class="input-label">피드백 대상 문장</label>
                        <input type="text" class="input-field" id="new-correction-target" placeholder="예: 1연의 '나 보기가 역겨워...'">
                    </div>
                    <div class="input-group">
                        <label class="input-label">선생님 피드백 및 조언</label>
                        <textarea class="input-field" id="new-correction-comment" rows="3" placeholder="개념 설명이나 감상 팁을 달아주세요."></textarea>
                    </div>
                    <button class="btn btn-accent btn-sm" onclick="addCorrection('${assign.id}')">첨삭 적용</button>
                    ${assign.status === 'submitted' ? 
                        `<button class="btn btn-primary btn-sm m-t-2 w-full" onclick="completeCorrection('${assign.id}')">첨삭 완료 및 발송</button>` : ''
                    }
                </div>
            ` : '';

            mainPaneHtml = `
                <div class="correction-board">
                    <div style="margin-bottom:0.75rem;" class="text-muted text-xs">
                        * 노란색 <span style="background:#FDE047; padding:0 3px; border-radius:2px; color:var(--color-text-main);">강조된 문장</span>을 누르거나 마우스를 올리면 연결된 선생님의 첨삭 카드가 강조됩니다.
                    </div>
                    
                    <!-- Paper Essay Box -->
                    <div class="essay-view-pane">
                        <div class="essay-title">${assign.title}</div>
                        <div style="white-space:pre-wrap;">${textWithHighlights}</div>
                    </div>
                    
                    <!-- Feedback Cards Pane -->
                    <div class="feedback-pane">
                        <h4 style="margin-bottom:0.5rem;"><i class="fa-solid fa-list-check"></i> 첨삭 및 코멘트 피드백</h4>
                        ${assign.corrections.length > 0 ? correctionsListHtml : `<p class="text-center text-muted" style="padding:2rem 0;">등록된 첨삭 코멘트가 없습니다.</p>`}
                    </div>
                    
                    ${tutorActionPanel}
                </div>
            `;
        }

        return `
            <div class="view" style="padding-bottom: 3rem;">
                <div class="top-bar">
                    <i class="fa-solid fa-chevron-left" style="cursor:pointer;" onclick="navigate('classroom')"></i>
                    <div class="top-bar-title">${assign.week} - 과제 분석방</div>
                    <div style="width: 20px;"></div>
                </div>
                
                <div class="m-b-3" style="border-bottom: 2px solid var(--color-border); padding-bottom: 1rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <h3 style="margin:0;">${assign.title}</h3>
                        ${assign.status === 'corrected' ? 
                            `<span class="badge-tag badge-verified"><i class="fa-solid fa-check-double"></i> 첨삭 완료</span>` : 
                            assign.status === 'submitted' ? 
                            `<span class="badge-tag" style="background:var(--color-warning-bg); color:var(--color-warning); font-weight:700;"><i class="fa-solid fa-hourglass-start"></i> 첨삭 대기</span>` :
                            `<span class="badge-tag badge-fee"><i class="fa-solid fa-pencil"></i> 미제출</span>`
                        }
                    </div>
                    <div class="text-muted text-xs m-t-2">제출 마감일: ${assign.date}</div>
                </div>
                
                ${mainPaneHtml}
            </div>
        `;
    },
    
    // 4.9 NOTIFICATION CENTER & TUTOR ALERTS
    notifications: () => {
        const listHtml = state.notifications.length > 0 ?
            state.notifications.map(n => {
                // If it's a request notification
                let actionsHtml = '';
                if (n.type === 'match_request' && !n.responded) {
                    actionsHtml = `
                        <div class="admin-card-actions m-t-2">
                            <button class="btn btn-accent btn-sm" onclick="acceptMatchRequest('${n.id}', '${n.requestId}')">수락</button>
                            <button class="btn btn-outline btn-sm" onclick="rejectMatchRequest('${n.id}', '${n.requestId}')">거절</button>
                        </div>
                    `;
                }

                return `
                    <div class="admin-card" style="border-left: 4px solid ${n.read ? 'var(--color-border)' : 'var(--color-accent)'};">
                        <div class="admin-card-header">
                            <span class="text-sm font-bold" style="color:var(--color-primary);">${n.title}</span>
                            <span class="text-xs text-muted">${n.time}</span>
                        </div>
                        <div class="admin-card-body" style="white-space:pre-wrap;">${n.body}</div>
                        ${actionsHtml}
                    </div>
                `;
            }).join('') :
            `<div class="text-center text-muted" style="padding:4rem 0;">새로운 알림이 없습니다.</div>`;

        // Mark all as read when opening notifications
        state.notifications.forEach(n => n.read = true);

        return `
            <div class="view">
                <div class="top-bar">
                    <div class="top-bar-title" style="margin: 0 auto;">알림 보관함</div>
                </div>
                
                <h3 class="m-b-3">새로 도착한 소식</h3>
                
                <div style="display:flex; flex-direction:column; gap:0.5rem;">
                    ${listHtml}
                </div>
                
                ${getBottomNav('notifications')}
            </div>
        `;
    },
    
    // 4.10 ADMIN DASHBOARD - VERIFYING PENDING TUTORS
    admin: () => {
        const pendingTutors = state.tutors.filter(t => !t.verified);
        
        const listHtml = pendingTutors.length > 0 ?
            pendingTutors.map(t => `
                <div class="admin-card">
                    <div class="admin-card-header">
                        <span class="text-sm font-bold" style="color:var(--color-primary);">${t.name} (${t.univ} ${t.major})</span>
                        <span class="badge-tag" style="background:var(--color-warning-bg); color:var(--color-warning);">검증 대기중</span>
                    </div>
                    <div class="admin-card-body">
                        <div><b>웹메일:</b> ${t.email}</div>
                        <div class="m-t-2"><b>첨부된 인증 서류:</b> <span class="text-accent">${t.documentUploaded}</span></div>
                    </div>
                    <div class="admin-card-actions m-t-2">
                        <button class="btn btn-primary btn-sm" onclick="approveTutorByAdmin('${t.id}')">명문대/성적 검증 승인</button>
                    </div>
                </div>
            `).join('') :
            `<div class="text-center text-muted" style="padding: 3rem 0;">검증 대기 중인 튜터가 없습니다.<br>모두 승인 완료된 상태입니다.</div>`;

        return `
            <div class="view">
                <div class="top-bar">
                    <i class="fa-solid fa-chevron-left" style="cursor:pointer;" onclick="navigate('classroom')"></i>
                    <div class="top-bar-title">관리자 승인 시스템</div>
                    <div style="width:20px;"></div>
                </div>
                
                <div class="admin-header">
                    <h3>튜터 제출 증명서 검증</h3>
                    <p class="text-xs" style="margin-top:0.25rem; opacity:0.8;">튜터가 회원가입 시 업로드한 수능 성적표 혹은 학생증을 실시간으로 확인하고 배지를 승인하는 관리자 패널입니다.</p>
                </div>
                
                <h4 class="m-b-2">대기 중인 검증 신청목록</h4>
                <div style="display:flex; flex-direction:column; gap:0.5rem;">
                    ${listHtml}
                </div>
                
                ${getBottomNav('admin')}
            </div>
        `;
    }
};

// ==========================================
// 5. Interactive Operations & Handlers
// ==========================================

// Demo login option
function demoLogin(role) {
    if (role === 'student') {
        state.user = {
            id: "student_demo",
            name: "김지우",
            role: "student",
            info: { grade: "고등학교 3학년", target: "목표 1등급" }
        };
        navigate('home');
    } else {
        state.user = {
            id: "tutor_1",
            name: "김민재",
            role: "tutor",
            info: { univ: "고려대학교", major: "국어국문학과" }
        };
        // Generate a simulated request to tutor_1 for demonstation if not exists
        if (state.counselingRequests.length === 0) {
            const reqId = "req_" + Date.now();
            state.counselingRequests.push({
                id: reqId,
                studentId: "student_demo",
                studentName: "김지우",
                studentGrade: "고등학교 3학년",
                studentTarget: "목표 1등급",
                tutorId: "tutor_1",
                text: "안녕하세요 김민재 선생님! 모의고사 현대시 분석에 큰 어려움을 겪고 있어서 과외를 신청하고 싶어요. 고전시가도 해석 공식을 익히고 싶습니다!"
            });
            state.notifications.push({
                id: "notif_" + Date.now(),
                type: "match_request",
                title: "새로운 1:1 과외 상담 신청",
                body: "김지우 학생으로부터 수능 문학 과외 신청서가 도착했습니다.\n\n[고민 사항]:\n\"안녕하세요 김민재 선생님! 모의고사 현대시 분석에 큰 어려움을 겪고 있어서 과외를 신청하고 싶어요...\"",
                time: "방금 전",
                read: false,
                requestId: reqId,
                responded: false
            });
        }
        navigate('classroom');
    }
}

// Sign up type select cards toggling
function selectSignupType(type) {
    state.tempUserType = type;
    document.querySelectorAll('.select-card').forEach(c => c.classList.remove('selected'));
    const selectedCard = document.getElementById(`card-${type}`);
    if (selectedCard) selectedCard.classList.add('selected');
}

function proceedToSignupForm() {
    if (state.tempUserType === 'student') {
        navigate('signup-student');
    } else {
        navigate('signup-tutor');
    }
}

// Student registration action
function submitStudentSignup() {
    const agree = document.getElementById('agree-terms').checked;
    const email = document.getElementById('student-email').value.trim();
    const pw = document.getElementById('student-pw').value;
    const confirm = document.getElementById('student-pw-confirm').value;
    const nick = document.getElementById('student-nick').value.trim();
    const grade = document.getElementById('student-grade').value;
    const target = document.getElementById('student-target').value;
    
    if (!agree) {
        alert("이용 약관 동의에 체크해 주세요.");
        return;
    }
    if (!email || !pw || !nick) {
        alert("모든 필수 항목을 입력해 주세요.");
        return;
    }
    if (pw !== confirm) {
        alert("비밀번호가 서로 다릅니다.");
        return;
    }
    
    // Set current active user
    state.user = {
        id: "student_" + Date.now(),
        name: nick,
        role: "student",
        info: { grade, target }
    };
    
    alert(`온문학 회원가입을 축하합니다, ${nick} 학생!`);
    navigate('home');
}

// Webmail simulated validation
function sendTutorWebmail() {
    const email = document.getElementById('tutor-webmail').value.trim();
    if (!email || !email.includes('@') || !email.includes('.ac.kr')) {
        alert("정확한 대학용 웹메일(예: name@univ.ac.kr)을 입력해 주세요.");
        return;
    }
    
    state.tempVerifyCode = Math.floor(1000 + Math.random() * 9000).toString();
    alert(`[인증 발송 완료] 입력하신 메일(${email})로 인증 링크를 발송했습니다!\n데모 인증 메일 확인을 위해 가상 이메일을 인증 처리합니다.`);
    state.emailVerified = true;
    render();
}

// Fake document file upload
function handleDocUpload(input) {
    if (input.files && input.files[0]) {
        state.uploadedDocName = input.files[0].name;
        const textLabel = document.getElementById('upload-status-text');
        if (textLabel) textLabel.innerText = `${input.files[0].name} (업로드 완료)`;
    }
}

// Tutor registration action
function submitTutorSignup() {
    const name = document.getElementById('tutor-name').value.trim();
    const loginEmail = document.getElementById('tutor-login-email').value.trim();
    const pw = document.getElementById('tutor-pw').value;
    const webmail = document.getElementById('tutor-webmail').value.trim();
    
    if (!name || !loginEmail || !pw) {
        alert("이름, 로그인 이메일, 비밀번호는 필수 입력 항목입니다.");
        return;
    }
    if (!state.emailVerified) {
        alert("대학 웹메일 인증을 완료해 주세요.");
        return;
    }
    
    const newTutorId = "tutor_" + Date.now();
    const newTutorObj = {
        id: newTutorId,
        name: name,
        univ: webmail.includes('korea.ac.kr') ? "고려대학교" : webmail.includes('snu.ac.kr') ? "서울대학교" : webmail.includes('yonsei.ac.kr') ? "연세대학교" : "명문대학교",
        email: loginEmail,
        major: "학과 미지정 (심사 중)",
        oneLiner: "온문학 공식 인증을 기다리고 있는 국어 튜터",
        fee: 30000,
        method: "BOTH",
        verified: false, // Wait for admin
        rating: 5.0,
        img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        career: "• 대학생 튜터 가입\n• 인증서류 심사 중",
        curriculum: "• 승인 완료 후 세부 교육과정 편집 가능",
        trialLesson: true,
        documentUploaded: state.uploadedDocName ? state.uploadedDocName : "미첨부(임시학생증대체)"
    };
    
    state.tutors.push(newTutorObj);
    
    // Automatically login as this new tutor
    state.user = {
        id: newTutorId,
        name: name,
        role: "tutor",
        info: { univ: newTutorObj.univ, major: newTutorObj.major }
    };
    
    alert(`튜터 계정이 성공적으로 등록되었습니다!\n명문대 재학/성적 검증 승인 절차를 위해 관리자 패널로 이동할 수 있습니다.`);
    navigate('admin');
}

// Admin validation click handler
function approveTutorByAdmin(tutorId) {
    const tutor = state.tutors.find(t => t.id === tutorId);
    if (tutor) {
        tutor.verified = true;
        tutor.oneLiner = "수능 문학의 출제 원리를 꿰뚫는 분석적 정밀 과외";
        tutor.major = "국어국문학과 22학번";
        tutor.career = "• 수능 국어 백분위 98% 인증 완료\n• 1:1 논술 및 정밀 첨삭 전문";
        tutor.curriculum = "• 1-4주차: 수능 현대시 기출 정복\n• 5주차이후: 개별 취약 갈래 심화 클리닉";
        
        alert(`[인증 승인] ${tutor.name} 튜터의 서류 검증이 완료되었습니다. 이제 프로필에 '명문대 재학/성적 검증 완료' 배지가 활성화됩니다.`);
        render();
    }
}

// Search filters handler
function setFilter(type, value) {
    if (type === 'univ') state.selectedUnivFilter = value;
    if (type === 'method') state.selectedMethodFilter = value;
    if (type === 'fee') {
        state.maxFeeFilter = parseInt(value);
        const label = document.getElementById('fee-range-label');
        if (label) label.innerText = `${state.maxFeeFilter.toLocaleString()}원 이하`;
    }
    render();
}

// Counseling Request Dialog pop-up
function openCounselingModal(tutorId) {
    const modalDiv = document.createElement('div');
    modalDiv.className = 'modal-backdrop';
    modalDiv.id = 'counseling-modal';
    
    const tutor = state.tutors.find(t => t.id === tutorId);
    
    modalDiv.innerHTML = `
        <div class="modal-content">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                <h3 style="margin:0;"><i class="fa-solid fa-paper-plane" style="color:var(--color-accent);"></i> ${tutor.name} 선생님 상담 신청</h3>
                <span style="font-size:1.5rem; cursor:pointer;" onclick="closeModal()">&times;</span>
            </div>
            
            <p class="text-muted text-xs m-b-2">현재 문학 공부에서의 자신의 고민, 약점, 수강 목표 등을 상세히 작성해 주세요.</p>
            
            <div class="input-group">
                <label class="input-label">나의 문학 파트 취약점 (예: 현대시 해석 어려움, 고전 용어 부족 등)</label>
                <textarea class="input-field" id="counsel-weakness-text" rows="5" style="resize:none; line-height:1.5;" placeholder="예) 모의고사를 풀 때 시간이 많이 모자랍니다. 특히 현대시 문제의 보기 적용이 어렵고 복합 지문에서 오답률이 높은 편입니다."></textarea>
            </div>
            
            <button class="btn btn-primary" onclick="submitCounselingRequest('${tutorId}')">상담 신청서 전송하기</button>
        </div>
    `;
    
    document.getElementById('app').appendChild(modalDiv);
}

function closeModal() {
    const modal = document.getElementById('counseling-modal');
    if (modal) modal.remove();
}

// Match counseling send action
function submitCounselingRequest(tutorId) {
    const text = document.getElementById('counsel-weakness-text').value.trim();
    if (!text) {
        alert("취약점을 입력해 주세요.");
        return;
    }
    
    const requestId = "req_" + Date.now();
    const requestObj = {
        id: requestId,
        studentId: state.user.id,
        studentName: state.user.name,
        studentGrade: state.user.info.grade || "고등학교 3학년",
        studentTarget: state.user.info.target || "목표 1등급",
        tutorId: tutorId,
        text: text
    };
    
    state.counselingRequests.push(requestObj);
    
    // Find tutor info
    const tutor = state.tutors.find(t => t.id === tutorId);
    
    // Simulate push alert sent to tutor
    const notifId = "notif_" + Date.now();
    state.notifications.push({
        id: notifId,
        type: "match_request",
        title: "새로운 1:1 과외 상담 신청",
        body: `${state.user.name} 학생으로부터 수능 문학 과외 신청서가 도착했습니다.\n\n[고민 사항]:\n"${text}"`,
        time: "방금 전",
        read: false,
        requestId: requestId,
        responded: false
    });
    
    closeModal();
    alert(`${tutor.name} 선생님에게 문학 과외 상담을 요청했습니다!\n선생님이 확인 후 수락하면 클래스룸이 열립니다.`);
    
    // Trigger instant mock push simulator on the UI screen
    showToast(
        "과외 상담 발송 완료", 
        `${tutor.name} 선생님에게 매칭 요청 알림이 발송되었습니다 (웹 푸시 완료).`
    );
}

// Toast notification control
function showToast(title, body) {
    const toast = document.getElementById('toast');
    const tTitle = document.getElementById('toastTitle');
    const tBody = document.getElementById('toastBody');
    
    if (toast && tTitle && tBody) {
        tTitle.innerText = title;
        tBody.innerText = body;
        toast.classList.remove('hidden');
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            hideToast();
        }, 5000);
    }
}

function hideToast() {
    const toast = document.getElementById('toast');
    if (toast) toast.classList.add('hidden');
}

function onToastClick() {
    hideToast();
    navigate('notifications');
}

// Tutor Accept request -> Generates a 1:1 Literature Classroom
function acceptMatchRequest(notificationId, requestId) {
    const notif = state.notifications.find(n => n.id === notificationId);
    const req = state.counselingRequests.find(r => r.id === requestId);
    
    if (notif && req) {
        notif.responded = true;
        
        // Create Classroom
        const classId = "class_" + Date.now();
        const newClassroom = {
            id: classId,
            studentId: req.studentId,
            studentName: req.studentName,
            studentGrade: req.studentGrade,
            studentTargetGrade: req.studentTarget,
            tutorId: state.user.id,
            tutorName: state.user.name,
            messages: [
                { sender: state.user.id, text: `반갑습니다, ${req.studentName} 학생! 보내주신 고민을 확인했습니다. 현대시/고전시가 독해를 완벽히 격파해 봅시다!`, time: "18:00" },
                { sender: req.studentId, text: "선생님 감사합니다! 열심히 하겠습니다!", time: "18:02" }
            ],
            assignments: [
                {
                    id: "assign_new_1",
                    week: "1주차",
                    title: "현대시 분석 - 김소월 <진달래꽃> 분석 및 감상평",
                    date: "2026-06-25",
                    status: "not_submitted",
                    text: "",
                    corrections: []
                }
            ]
        };
        
        state.classrooms.push(newClassroom);
        state.activeClassroomId = classId;
        
        alert(`과외 신청을 수락했습니다!\n${req.studentName} 학생과의 1:1 '문학 클래스룸(대화방 및 게시판)'이 자동 개설되었습니다.`);
        navigate('classroom');
    }
}

function rejectMatchRequest(notificationId, requestId) {
    const notif = state.notifications.find(n => n.id === notificationId);
    if (notif) {
        notif.responded = true;
        alert("신청을 거절하였습니다.");
        render();
    }
}

// Classroom Tab Control
function setClassroomTab(tab) {
    state.activeClassroomTab = tab;
    render();
}

// Chat functions
function handleChatKeypress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const input = document.getElementById('chat-text-input');
    if (!input) return;
    
    const text = input.value.trim();
    if (!text) return;
    
    const cls = state.classrooms.find(c => c.id === state.activeClassroomId);
    if (cls) {
        const timeNow = new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false });
        cls.messages.push({
            sender: state.user.id,
            text: text,
            time: timeNow
        });
        
        input.value = '';
        render();
        
        // Auto mock reply from the other side after 1.5 seconds
        setTimeout(() => {
            const replyMsg = state.user.role === 'student' ? 
                `네 지우 학생, 1주차 작품 분석 게시판 과제를 얼른 채워 제출해 주세요! 지켜보고 있답니다. 👍` :
                `선생님, 방금 말씀하신 작품 분석 파트 개념을 교재에서 확인해 볼게요!`;
                
            cls.messages.push({
                sender: state.user.role === 'student' ? cls.tutorId : cls.studentId,
                text: replyMsg,
                time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false })
            });
            render();
        }, 1500);
    }
}

// Open assignment pane
function openAssignmentDetail(assignId) {
    navigate('assignment-detail', { id: assignId });
}

// Student submits analysis text
function submitAssignmentText(assignId) {
    const text = document.getElementById('submit-essay-text').value.trim();
    if (!text) {
        alert("작품 분석 글을 입력해 주세요.");
        return;
    }
    
    const cls = state.classrooms.find(c => c.id === state.activeClassroomId);
    const assign = cls.assignments.find(a => a.id === assignId);
    
    if (assign) {
        assign.text = text;
        assign.status = 'submitted';
        
        alert("문학 작품 분석 과제가 성공적으로 제출되었습니다!\n선생님의 첨삭 피드백을 기다려 주세요.");
        navigate('classroom');
        
        // Push alert to tutor
        state.notifications.push({
            id: "notif_" + Date.now(),
            type: "assignment_submitted",
            title: "새로운 과제 분석 제출 완료",
            body: `${cls.studentName} 학생이 [${assign.week} - ${assign.title}] 분석 과제를 제출하여 첨삭을 기다리고 있습니다.`,
            time: "방금 전",
            read: false,
            requestId: null,
            responded: true
        });
    }
}

// Tutor selects correction index to link with text hover
function highlightCorrectionSelected(index) {
    // Remove active styles
    document.querySelectorAll('.highlight-correction').forEach(e => e.classList.remove('active'));
    document.querySelectorAll('.feedback-bubble-card').forEach(e => e.classList.remove('active'));
    
    // Add active styles
    const highlightElement = document.getElementById(`highlight-${index}`);
    if (highlightElement) highlightElement.classList.add('active');
    
    const cardElement = document.getElementById(`feedback-card-${index}`);
    if (cardElement) {
        cardElement.classList.add('active');
        // Scroll card element into view smoothly in feedback pane
        cardElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Tutor inserts new correction
function addCorrection(assignId) {
    const target = document.getElementById('new-correction-target').value.trim();
    const comment = document.getElementById('new-correction-comment').value.trim();
    
    if (!target || !comment) {
        alert("첨삭 대상 문장과 피드백 의견을 모두 입력해 주세요.");
        return;
    }
    
    const cls = state.classrooms.find(c => c.id === state.activeClassroomId);
    const assign = cls.assignments.find(a => a.id === assignId);
    
    if (assign) {
        // Find index of target text
        const startIdx = assign.text.indexOf(target);
        if (startIdx === -1) {
            alert("제출된 본문 글 내용 속에 '피드백 대상 문장'이 완전히 똑같이 포함되어 있어야 합니다.\n정확히 복사 붙여넣기 하거나 확인해 주세요.");
            return;
        }
        
        assign.corrections.push({
            start: startIdx,
            end: startIdx + target.length,
            target: target,
            comment: comment
        });
        
        // Reset input fields
        document.getElementById('new-correction-target').value = '';
        document.getElementById('new-correction-comment').value = '';
        
        alert("첨삭 내용이 추가되었습니다! 아래 목록에서 확인하실 수 있습니다.");
        render();
    }
}

// Tutor finishes correction draft
function completeCorrection(assignId) {
    const cls = state.classrooms.find(c => c.id === state.activeClassroomId);
    const assign = cls.assignments.find(a => a.id === assignId);
    
    if (assign) {
        assign.status = 'corrected';
        alert("첨삭 지도가 완료되어 학생에게 전송되었습니다!");
        navigate('classroom');
        
        // Push alert to student
        state.notifications.push({
            id: "notif_" + Date.now(),
            type: "assignment_corrected",
            title: "선생님의 첨삭 코멘트 도착!",
            body: `${cls.tutorName} 선생님께서 제출하신 [${assign.week}] 분석 과제의 1:1 첨삭 지도를 마쳤습니다. 클래스룸에서 확인해 보세요!`,
            time: "방금 전",
            read: false,
            requestId: null,
            responded: true
        });
    }
}

// ==========================================
// 6. Bootstrap Initial Setup
// ==========================================

function render() {
    const container = document.getElementById('app');
    if (!container) return;
    
    const viewBuilder = views[state.currentView];
    if (viewBuilder) {
        container.innerHTML = viewBuilder();
    } else {
        container.innerHTML = `<div>우효! 찾으시는 뷰(${state.currentView})가 아직 준비되지 않았습니다.</div>`;
    }
}

// Start application
window.addEventListener('DOMContentLoaded', () => {
    // Initial load
    render();
});
