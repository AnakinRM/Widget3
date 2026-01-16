import { useNavigate } from 'react-router-dom'
import './IntroPage.css'

function IntroPage() {
    const navigate = useNavigate()

    const handleStart = () => {
        navigate('/welcome')
    }

    return (
        <div className="intro-page">
            <div className="intro-header">
                <div className="intro-badge">
                    <span className="intro-badge-dot"></span>
                    Demo Preview
                </div>
                <div className="intro-logo">
                    <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="60" height="60" rx="14" fill="white" />
                        <path d="M30 12L44 20V36L30 44L16 36V20L30 12Z" fill="#0d9488" />
                        <path d="M30 20L38 25V33L30 38L22 33V25L30 20Z" fill="white" />
                    </svg>
                </div>
                <h1 className="intro-title">KYB Widget Demo</h1>
                <p className="intro-subtitle">Know-Your-Business 验证流程演示</p>
            </div>

            <div className="intro-container">
                {/* 流程概览 */}
                <div className="intro-section">
                    <h2 className="intro-section-title">
                        <span className="intro-section-title-icon">📋</span>
                        用户提交流程
                    </h2>
                    <div className="intro-flow">
                        <div className="intro-flow-step">
                            <div className="intro-flow-step-number">1</div>
                            <span className="intro-flow-step-title">欢迎页 &<br />邮箱登录</span>
                        </div>
                        <div className="intro-flow-arrow">→</div>
                        <div className="intro-flow-step">
                            <div className="intro-flow-step-number">2</div>
                            <span className="intro-flow-step-title">企业<br />基本信息</span>
                        </div>
                        <div className="intro-flow-arrow">→</div>
                        <div className="intro-flow-step">
                            <div className="intro-flow-step-number">3</div>
                            <span className="intro-flow-step-title">UBO<br />受益人信息</span>
                        </div>
                        <div className="intro-flow-arrow">→</div>
                        <div className="intro-flow-step">
                            <div className="intro-flow-step-number">4</div>
                            <span className="intro-flow-step-title">身份<br />验证</span>
                        </div>
                        <div className="intro-flow-arrow">→</div>
                        <div className="intro-flow-step">
                            <div className="intro-flow-step-number">5</div>
                            <span className="intro-flow-step-title">文档<br />上传</span>
                        </div>
                        <div className="intro-flow-arrow">→</div>
                        <div className="intro-flow-step">
                            <div className="intro-flow-step-number">✓</div>
                            <span className="intro-flow-step-title">提交<br />审核</span>
                        </div>
                    </div>
                </div>

                {/* 后台审核状态 - 重点强调 */}
                <div className="intro-section intro-section-highlight">
                    <h2 className="intro-section-title">
                        <span className="intro-section-title-icon">🔍</span>
                        后台审核状态（重点）
                    </h2>
                    <p className="intro-section-desc">
                        用户提交 KYB 资料后，后台管理系统进行审核。审核完毕后会返回以下三种状态之一：
                    </p>
                    <div className="intro-status-grid">
                        <div className="intro-status-card intro-status-passed">
                            <div className="intro-status-icon">✅</div>
                            <h3 className="intro-status-title">Verification Passed</h3>
                            <p className="intro-status-desc">审核通过，展示成功页面</p>
                            <span className="intro-status-badge intro-status-badge-simple">展示结果页</span>
                        </div>
                        <div className="intro-status-card intro-status-failed">
                            <div className="intro-status-icon">❌</div>
                            <h3 className="intro-status-title">Verification Failed</h3>
                            <p className="intro-status-desc">审核失败，展示失败页面</p>
                            <span className="intro-status-badge intro-status-badge-simple">展示结果页</span>
                        </div>
                        <div className="intro-status-card intro-status-resubmit">
                            <div className="intro-status-icon">🔄</div>
                            <h3 className="intro-status-title">Resubmission Required</h3>
                            <p className="intro-status-desc">需要重新提交部分信息</p>
                            <span className="intro-status-badge intro-status-badge-action">进入 Widget 修改</span>
                        </div>
                    </div>

                    {/* Resubmission 重点说明 */}
                    <div className="intro-resubmit-highlight">
                        <div className="intro-resubmit-header">
                            <span className="intro-resubmit-icon">⚠️</span>
                            <strong>Resubmission Required 状态 - 设计重点</strong>
                        </div>
                        <div className="intro-resubmit-content">
                            <p>当后台审核返回 <code>Resubmission Required</code> 状态时，用户需要重新进入 Widget 修改指定字段：</p>
                            <ul>
                                <li><strong>字段级别提示</strong>：后台会返回具体哪些字段需要修改（如：公司名称、注册号、UBO信息等）</li>
                                <li><strong>错误高亮显示</strong>：需要修改的字段会被高亮标注，显示错误原因</li>
                                <li><strong>定向修改</strong>：用户只需修改被标记的字段，无需重新填写全部信息</li>
                                <li><strong>重新提交</strong>：修改完成后重新提交审核</li>
                            </ul>
                            <p className="intro-resubmit-note">💡 这个交互流程是设计的核心场景之一，请重点关注错误提示的 UI 呈现方式</p>
                        </div>
                    </div>
                </div>

                {/* 功能模块 */}
                <div className="intro-section">
                    <h2 className="intro-section-title">
                        <span className="intro-section-title-icon">⚡</span>
                        主要功能模块
                    </h2>
                    <div className="intro-features">
                        <div className="intro-feature-card">
                            <div className="intro-feature-icon">🏢</div>
                            <h3 className="intro-feature-title">企业信息采集</h3>
                            <p className="intro-feature-desc">
                                公司名称、注册号、地址等基本信息的表单输入，支持下拉选择国家/地区
                            </p>
                        </div>
                        <div className="intro-feature-card">
                            <div className="intro-feature-icon">👥</div>
                            <h3 className="intro-feature-title">UBO 受益人管理</h3>
                            <p className="intro-feature-desc">
                                添加/编辑/删除受益人，支持直接和间接持股，持股比例动态计算
                            </p>
                        </div>
                        <div className="intro-feature-card">
                            <div className="intro-feature-icon">🔐</div>
                            <h3 className="intro-feature-title">身份验证</h3>
                            <p className="intro-feature-desc">
                                支持 Liveness、mDL、护照等多种验证方式，显示验证状态
                            </p>
                        </div>
                        <div className="intro-feature-card">
                            <div className="intro-feature-icon">📄</div>
                            <h3 className="intro-feature-title">文档上传</h3>
                            <p className="intro-feature-desc">
                                支持营业执照、地址证明等文档上传，带预览和删除功能
                            </p>
                        </div>
                    </div>
                </div>

                {/* 调试导航器使用说明 */}
                <div className="intro-section">
                    <h2 className="intro-section-title">
                        <span className="intro-section-title-icon">🛠️</span>
                        调试导航器使用说明
                    </h2>
                    <div className="intro-navigator-guide">
                        <div className="intro-navigator-preview">
                            <div className="intro-navigator-mock">
                                <div className="intro-navigator-mock-header">
                                    <span className="intro-navigator-mock-dot"></span>
                                    <span className="intro-navigator-mock-dot"></span>
                                    <span className="intro-navigator-mock-dot"></span>
                                </div>
                                <div className="intro-navigator-mock-buttons">
                                    <span>Show Errors</span>
                                    <span>Login</span>
                                    <span>Step 1</span>
                                    <span>Step 2</span>
                                    <span>...</span>
                                </div>
                                <div className="intro-navigator-mock-status">
                                    <span className="mock-btn-passed">✓ Passed</span>
                                    <span className="mock-btn-failed">✗ Failed</span>
                                </div>
                            </div>
                        </div>
                        <div className="intro-navigator-info">
                            <h3>页面左下角的调试导航器</h3>
                            <ul>
                                <li><strong>快速跳转</strong>：点击 Step 1~4 按钮可直接跳转到对应步骤，无需逐页填写</li>
                                <li><strong>Show Errors</strong>：开启后会在各页面显示所有验证错误提示，方便查看 Resubmission 场景下的错误 UI</li>
                                <li><strong>Passed / Failed</strong>：快速跳转到审核通过/失败的结果页面</li>
                                <li><strong>Login</strong>：返回登录流程起始页</li>
                            </ul>
                            <p className="intro-navigator-tip">💡 建议先完整体验一遍流程，再使用导航器查看各个状态的 UI</p>
                        </div>
                    </div>
                </div>

                {/* 设计注意事项 */}
                <div className="intro-section">
                    <h2 className="intro-section-title">
                        <span className="intro-section-title-icon">💡</span>
                        设计注意事项
                    </h2>
                    <div className="intro-note">
                        <span className="intro-note-icon">⚠️</span>
                        <div className="intro-note-content">
                            <strong>这是交互功能演示 Demo</strong><br />
                            当前页面样式仅供参考，请根据设计规范重新设计 UI。本 Demo 主要用于展示业务逻辑和交互流程，
                            包括表单验证、状态切换、数据联动等功能。
                        </div>
                    </div>
                </div>

                {/* 开始按钮 */}
                <div className="intro-actions">
                    <button className="intro-start-btn" onClick={handleStart}>
                        开始体验 Demo →
                    </button>
                    <span className="intro-hint">点击按钮进入完整流程演示</span>
                </div>
            </div>
        </div>
    )
}

export default IntroPage
