**Widget 支持 Know Your Business SDK**

**文档修订历史记录：**

<table>
<colgroup>
<col style="width: 13%" />
<col style="width: 13%" />
<col style="width: 11%" />
<col style="width: 61%" />
</colgroup>
<tbody>
<tr class="odd">
<td><strong>版本</strong></td>
<td><strong>修订日期</strong></td>
<td><strong>修订人</strong></td>
<td><strong>修订内容</strong></td>
</tr>
<tr class="even">
<td>v2.2</td>
<td>2025/12/16</td>
<td>@王嘉浩 Lucas</td>
<td>补充3.2.4开放接口说明；</td>
</tr>
<tr class="odd">
<td>v2.1</td>
<td>2025/12/05</td>
<td>@王嘉浩 Lucas</td>
<td>补充3.2.1.3绑定关系；</td>
</tr>
<tr class="even">
<td>v2.0</td>
<td>2025/12/04</td>
<td>@王嘉浩 Lucas</td>
<td>补充3.2 Widget接入SDK；</td>
</tr>
<tr class="odd">
<td>v1.7</td>
<td>2025/11/19</td>
<td>@王嘉浩 Lucas</td>
<td>修改Step4上传文件缩略图交互；</td>
</tr>
<tr class="even">
<td>v1.6</td>
<td>2025/11/10</td>
<td>@王嘉浩 Lucas</td>
<td>补充3.1.2.2.2 登录态说明</td>
</tr>
<tr class="odd">
<td>v1.5</td>
<td>2025/11/7</td>
<td>@王嘉浩 Lucas</td>
<td>补充文档细节</td>
</tr>
<tr class="even">
<td>v1.4</td>
<td>2025/11/5</td>
<td>@王嘉浩 Lucas</td>
<td>补充说明3.1.2.5进行zkKYC的按钮样式与状态</td>
</tr>
<tr class="odd">
<td>v1.3</td>
<td>2025/10/31</td>
<td>@王嘉浩 Lucas</td>
<td>补充3.2.2 项目方APIKey的说明</td>
</tr>
<tr class="even">
<td>v1.2</td>
<td>2025/10/21</td>
<td>@王嘉浩 Lucas</td>
<td><p>补充3.1.2.2.1登录复用逻辑；</p>
<p>补充3.1.2.5.1.2 邮箱不一致时处理逻辑；</p>
<p>新增3.2.1 Dashboard登陆系统说明；</p></td>
</tr>
<tr class="odd">
<td>v1.1</td>
<td>2025/10/17</td>
<td>@王嘉浩 Lucas</td>
<td>逻辑细节补充；</td>
</tr>
<tr class="even">
<td>v1.0</td>
<td>2025/09/17</td>
<td>@王嘉浩 Lucas</td>
<td>创建需求；</td>
</tr>
</tbody>
</table>

1\. **概述**

1.1 **User story**

<table>
<colgroup>
<col style="width: 13%" />
<col style="width: 86%" />
</colgroup>
<tbody>
<tr class="odd">
<td><strong>内容说明</strong></td>
<td><strong>作为</strong> 项目方的<strong>方案管理员（Program Admin）</strong>，<strong>我想要</strong> 在 Dashboard 配置并发布一个 <strong>KYB 产品</strong>，使前端 <strong>Widget</strong> 按配置<strong>采集企业信息/UBO&amp;SMO/文件并触发 KYC+PoA</strong>，提交后进入<strong>人工审核</strong>，且所有结构化数据与原件<strong>安全存储</strong>；<strong>以便于</strong> 快速、合规地完成企业尽调并降低集成成本与运营风险。</td>
</tr>
<tr class="even">
<td><strong>验收标准</strong></td>
<td><p><strong>Widget 端</strong>：收集 <strong>KYB</strong> 所需的企业信息（按配置展示并校验必填项）。</p>
<p><strong>H5 端</strong>：采集每位控制人的<strong>身份验证（KYC）与住址证明（PoA）</strong>，并与该个人一一绑定。</p>
<p><strong>Dashboard 端</strong>：配置 Widget 的采集项（字段/文件及“<strong>必填/可选/隐藏</strong>”规则）。</p></td>
</tr>
</tbody>
</table>

1.1 **需求背景及目标**

<table>
<colgroup>
<col style="width: 14%" />
<col style="width: 85%" />
</colgroup>
<tbody>
<tr class="odd">
<td><strong>需求背景</strong></td>
<td>随着 Stablecoin / RWA 升温，缺乏企业信息核验使 zkMe 的身份体系在机构侧存在空缺，项目方希望能够使用一体化的服务；通过引入 <strong>KYB</strong>，可补齐“企业主体—受控人”双端能力，完善合规与信任基础。</td>
</tr>
<tr class="even">
<td><strong>目标</strong></td>
<td><p>本次需求需要完成以下目标：</p>
<p>支持Widget收集KYB相关文件与信息</p>
<p>支持Dashboard来配置Widget中所收集的信息</p></td>
</tr>
</tbody>
</table>

1.2 **各模块对接人**

|          |                                      |
|----------|--------------------------------------|
| **角色** | **人员**                             |
| **产品** | @王嘉浩 Lucas                        |
| **设计** | @梁司鸿 Chom                         |
| **前端** | @何秋霖 Jolan                        |
| **后端** | @邝应攀 Jasper                       |
| **测试** | @周世传 Bryan@肖玫珊 Mary@陆美安 Mia |

1.3 **名词解释**

|                                                                              |                                                                                                         |
|------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------|
| 名词                                                                         | 解释                                                                                                    |
| Know Your Business（**KYB**）                                                | 企业主体身份核验流程：采集并核验企业注册信息、受益所有人/管理层信息与公司文件，用于合规尽调与风险控制。 |
| Ultimate Beneficial Owner（**UBO**）                                         | 最终受益所有人：直接或间接持有企业股份、或最终控制/受益的自然人。                                       |
| Senior Managing Official（**SMO**）                                          | 高级管理人员：当无人达到 UBO 阈值时，用于识别具备经营管理控制权的负责人。                               |
| Anti-Money Laundering / Countering the Financing of Terrorism（**AML/CFT**） | 反洗钱/反恐怖融资筛查：含制裁名单、政治公众人物（PEP）、不良媒体等检查。                                |
| Politically Exposed Person（**PEP**）                                        | 政治公众人物：在重要公职任职或与其关系密切的人员，需强化尽调。                                          |
| Jurisdiction of Incorporation                                                | 注册司法辖区（国家/地区），建议使用 ISO 3166-1 列表。                                                   |
| Legal Form / Entity Type                                                     | 企业法律形态/实体类型（如 Ltd、LLC、Partnership、Non-profit 等）。                                      |
| Company Registration Number                                                  | 公司注册号：由注册机关签发的主体唯一识别号（仅字母数字，少数地区含分隔符）。                            |
| UBO Threshold（10% / 25%）                                                   | UBO 识别阈值：当自然人持股或控制比例达到该阈值时，应被识别为 UBO。                                      |
| Ownership Structure（Direct / Indirect）                                     | 股权/控制结构：包括直接持股与经中间实体的间接持股路径与比例。                                           |
| KYB Program（方案）                                                          | 一组 KYB 配置与规则的集合，用于驱动前端 Widget 与后续审核流程。                                         |
| Controller / Controlling Person                                              | 控制人：指被识别为 UBO 或 SMO 的自然人，需要完成 KYC/PoA 验证。                                         |
| Business Wallet Address                                                      | 企业链上地址：用于对接链上交互或（可选）接收链上验证凭证；不公开原始公司数据。                          |
| Business SBT（on-chain business verification token）                         | 可选的链上业务验证凭证（Soulbound Token）：仅写入最小化状态/元数据，不包含原始文件。                    |
| Articles of Association / Bylaws                                             | 公司章程/细则：企业治理与股本规则的基础文件。                                                           |
| Register of Directors / Shareholders                                         | 董事名册 / 股东名册：列示董事/股东姓名、任命/持股信息等。                                               |
| Board Resolution                                                             | 董事会决议：授权开户/签字人或本次对接相关事项的正式决议。                                               |
| Proof of Registered Address                                                  | 注册地址证明：证明企业法定注册地址的文件。                                                              |
| Tax Identification Number（**TIN**）                                         | 税务识别号：税务登记的唯一编号（如 VAT/GST/TIN 证据）。                                                 |

2\. **需求概述**

2.1 **KYB整体结构**

<img src="kyb_sdk_files/media/image1.jpeg" style="width:5.75in;height:4.25in" />

2.2 **需求列表**

|              |                                                     |      |        |                                                                                      |
|--------------|-----------------------------------------------------|------|--------|--------------------------------------------------------------------------------------|
| 模块         | 功能名称                                            | 版本 | 优先级 | 说明                                                                                 |
| zkMe widget  | Widget 根据 Backend 配置，调用相应的KYB收集信息流程 | 一期 | **P0** | 根据项目方在 Backend Configuration 的配置，调用 zkKYB 的不同配置流程，进行信息收集； |
|              | Widget支持审核出问题后，修改数据并重新上传          | 二期 | **P1** | 当审核不通过时，发送邮件提醒企业重新提交信息，在需要修改的信息上标红。完成后重新提交 |
|              | 显示验证通过页面                                    | 二期 | **P1** | 验证通过后，展现相应页面并返回到商户；                                               |
|              | Widget展现当前审核进度                              | 四期 | **P3** | 根据后台审核的进度，向企业展现当前审核的进度；                                       |
| Backend      | 新增KYB Dashboard                                   | 一期 | **P0** | 支持项目方在Dashboard中配置KYB的流程；                                               |
|              | 商户与方案看板支持                                  | 三期 | **P2** | 支持项目方在Dashboard中查看所配置的信息与用户信息；                                  |
| 后台管理系统 | 审核收集到的KYB信息                                 | 二期 | **P1** | 查看收集到的KYB信息，并且在对应信息出审查是否通过，未通过信息需要标注。              |

2.3 **业务逻辑**

【Know your Business 业务完成流程逻辑图】

<img src="kyb_sdk_files/media/image2.jpeg" style="width:5.75in;height:1.77083in" />

3\. **需求详情**

3.1 **Widget**

3.1.1 **Know Your Business**

3.1.1.1 **基本说明**

|                 |                                                                                                                                                                                                                                                 |
|-----------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 需求内容        | 说明                                                                                                                                                                                                                                            |
| KYB信息获取流程 | 通过 **Widget** 按后台配置采集：企业基本信息、UBO/SMO 信息与持股路径、所需公司文件（多文件上传）；同时为每位控制人生成移动端验证链接/二维码，获取 **KYC（身份）** 与 **PoA（住址）** 数据，所有数据与该 Program/企业案例绑定。                  |
| KYB验证流程     | 本期采用**人工审核**为主：合规专员核对注册信息与文件真伪、比对 UBO/SMO 与持股比例、检查制裁/PEP/不良信息、复核 KYC/PoA 一致性；按规则给出 **Under Review → Verification Passed / Action Required / Verification Failed** 结论，并记录审计日志。 |
| 数据存储        | 结构化字段（表单、计算结果、状态）**直接保存至后端数据库**；**原件**（身份证明/地址证明/公司文件）以**原始文件**形式保存（保留原始文件名与哈希），**加密存储**并基于权限访问；暂不涉及上链；                                                    |

**KYB状态说明**

<table>
<colgroup>
<col style="width: 23%" />
<col style="width: 31%" />
<col style="width: 44%" />
</colgroup>
<tbody>
<tr class="odd">
<td>Status</td>
<td>状态说明</td>
<td>判断条件</td>
</tr>
<tr class="even">
<td>Verification Started</td>
<td>正在进行KYB验证</td>
<td><p>企业在登录完成，提交步骤一信息后</p>
<p><del>当失败后，重新上传文件时（同样在登陆时更改为此状态）</del></p></td>
</tr>
<tr class="odd">
<td>Info Submitted</td>
<td>已经完成并且提交KYB信息</td>
<td>走到<strong>3.1.2.7 【步骤-5：完成页面】</strong>时</td>
</tr>
<tr class="even">
<td>Under Review</td>
<td>当zkMe工作人员正在手动检查文件</td>
<td>当工作人员开始审查文件时</td>
</tr>
<tr class="odd">
<td>Resubmission Required</td>
<td>需要进一步提交文件</td>
<td>当工作人员发现有文件需要重新提交时</td>
</tr>
<tr class="even">
<td>Verification Passed</td>
<td>验证通过</td>
<td>当手动验证通过时</td>
</tr>
<tr class="odd">
<td>Verification Failed</td>
<td>验证失败</td>
<td>当手动验证失败时</td>
</tr>
</tbody>
</table>

3.1.2 **KYB全流程说明**

3.1.2.1 **首页面展示**

<img src="kyb_sdk_files/media/image3.png" style="width:5.75in;height:3.22917in" />

**页面说明**：用于提示用户开始 KYB（企业验证） 流程，说明验证的目的、结果（Business SBT 铸造）及隐私保护机制，并提供进入验证流程的入口。

**交互逻辑**

标题展示：显示「Verify Your Business」及副标题「Know-Your-Business (KYB)」，向用户传达页面目的。

信息展示：说明验证内容（企业注册信息、UBO/制裁筛查、签署人验证）及结果（Business SBT 铸造）。

隐私提示：展示数据存储与链上最小化证明机制，确保用户理解数据处理方式。

确认声明：在底部展示合规声明与政策链接，用户需确认已阅读并同意（包括提供他人信息时需确保告知和同意）。

按钮交互：点击 Continue 进入下一步登录流程。

3.1.2.2 **登录流程**

**流程说明**：本登录流程**专为 KYB 设计**，用于确认被验证企业的身份；与既有 **zkMe 登录**与**Dashboard 登录**相互独立，需明确区分使用场景。

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><img src="kyb_sdk_files/media/image4.png" style="width:2.70833in;height:1.52083in" /></p>
<p><img src="kyb_sdk_files/media/image5.png" style="width:2.70833in;height:1.52083in" /></p>
<p><img src="kyb_sdk_files/media/image6.png" style="width:2.70833in;height:1.52083in" /></p></td>
<td><p><strong>页面说明</strong>：收集合规登录邮箱，完成基础格式校验并触发发送验证码。</p>
<p><strong>交互逻辑</strong>：</p>
<p><strong>输入邮箱</strong>：单一 Email 字段；支持粘贴与英文输入法；初始为空。</p>
<p>失焦时进行校验</p>
<p>对填写邮箱进行邮箱格式校验</p>
<p>若校验失败：显示「Please enter a valid email address.」；输入框标红。</p>
<p><strong>发送验证码：</strong></p>
<p>Continue 默认禁用；当有填写内容时启用。</p>
<p>点击Continue按钮后进入 loading；</p>
<p>若校验成功：则调用API通过邮箱发送验证码；</p></td>
</tr>
</tbody>
</table>

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><img src="kyb_sdk_files/media/image7.png" style="width:2.70833in;height:1.52083in" /></p>
<p><img src="kyb_sdk_files/media/image8.png" style="width:2.70833in;height:1.52083in" /></p>
<p><img src="kyb_sdk_files/media/image9.png" style="width:2.70833in;height:1.52083in" /></p>
<p><img src="kyb_sdk_files/media/image10.png" style="width:2.70833in;height:1.52083in" /></p></td>
<td><p><strong>页面说明：</strong>输入并验证 6 位邮箱验证码；处理成功、错误、过期与重发。</p>
<p><strong>交互逻辑</strong></p>
<p>跳转到该页面后，下方文案进行60秒倒计时，倒计时结束后展示Resend code按钮；</p>
<p><strong>验证码输入</strong>：6 个格；逐位自动跳转；支持整段粘贴 6 位数字；退格回跳。</p>
<p><strong>校验触发</strong>：</p>
<p>满 6 位自动校验提交。</p>
<p>提交期间按钮 loading、输入框只读。</p>
<p><strong>校验结果：</strong></p>
<p>校验成功：验证通过即登录成功，若该邮箱未注册，则自动进行注册，并进入到 <strong>3.1.2.3步骤-1</strong> 当中。</p>
<p>校验失败：</p>
<p>码不匹配：显示「Verification code incorrect. Please try again.」，输入框标红；清空或保留按设计；可再次输入。</p>
<p>验证码过期：</p>
<p>显示「Code expired」输入框标红。</p>
<p>展示 Resend code；点击后调用「重发验证码」API；成功则重置计时并保留在本页。</p>
<p><strong>返回按钮</strong>：</p>
<p>点击左上角返回按钮，返回到输入邮箱页面。</p>
<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td>登录完毕后，将该KYB状态修改为Verification Strted</td>
</tr>
</tbody>
</table></td>
</tr>
</tbody>
</table>

3.1.2.2.1 **登录复用逻辑**

**目的**：降低同一用户在不同方案中重复填写的成本。

**触发条件：**当同一用户（同一邮箱）在不同方案中登录时，触发资料复用。

**复用与回填：**用户再次进入任一方案时，系统会以**最近一次保存的资料**为准，**自动回填**到当前表单，帮助用户快速完成填写。

**保存策略：**

用户点击保存时，仅把**本次在当前方案的新增/修改**保存到**当前方案的数据空间**；

**不会覆盖**其他方案中此前已保存的资料。换言之：**跨方案回填、各方案独立保存**。

3.1.2.2.2 **登录态说明**

**退出后返回场景：**

场景说明：当页面进行一半，刷新页面再展示的场景

显示第一步的页面

已保存的数据需要自动填写到表单中

**登录态失效：**

场景说明：当停留该页面过久导致登录态失效时

点击任意按钮，返回到**初始页面**

3.1.2.3 **步骤-1：输入企业基本信息**

【设计稿】- 输入企业基本信息

<img src="kyb_sdk_files/media/image11.png" style="width:5.75in;height:3.22917in" />

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>【设计稿】- 填写表单状态</p>
<p><img src="kyb_sdk_files/media/image12.png" style="width:2.70833in;height:6.4375in" /></p></td>
<td><p><strong>页面说明</strong>：该页面用于收集企业的核心注册信息与业务信息，上方文案简要的描述这一步骤的作用，作为 <strong>KYB（Know Your Business）验证</strong> 的基础。页面分为两个部分：</p>
<p><strong>Company Registration Details</strong> — 收集企业的法定注册信息，用于确认企业主体身份；</p>
<p><strong>Business Profile</strong> — 收集企业的经营资料、联系方式和链上交互信息，用于进一步合规审查与对外识别。</p>
<p>交互说明：</p>
<p>所有选项的必填与选填由Dashboard中配置实现；</p>
<p>所有下拉框均可点击右侧x删除选项；</p>
<p>Continue 按钮：</p>
<p>点击后，先校验所有的填写选项</p>
<p>校验成功，进入 <strong>3.1.2.4 【步骤-2：填写UBO信息】</strong>；</p>
<p>若校验失败，则在相应校验失败的地方标红并且出现错误文案；</p>
<p>校验规则：</p>
<p>若必填字段没有填写，则相应地方标红，并且下方出现红色文案：This field is required.</p>
<p>其余校验规则见下方详情；</p></td>
</tr>
</tbody>
</table>

3.1.2.3.1 **Company Registration Details**

**说明**：用于确认企业主体的法定注册信息，需要与官方注册文件保持一致。这部分信息是 KYB 的核心字段，错误或缺失将导致验证失败。

字段表：

<table>
<colgroup>
<col style="width: 6%" />
<col style="width: 18%" />
<col style="width: 75%" />
</colgroup>
<tbody>
<tr class="odd">
<td>序号</td>
<td>字段名称</td>
<td>字段说明</td>
</tr>
<tr class="even">
<td>1</td>
<td><strong>Registered Legal Name</strong></td>
<td><p><strong>定义</strong>：公司法定注册名。</p>
<p><strong>格式</strong>：文本输入；长度≤160 个字符。</p>
<p>错误文案：<em>Please enter a name within 160 characters.</em></p></td>
</tr>
<tr class="odd">
<td>2</td>
<td><strong>Public / Trading Name (Doing Business As, if applicable)</strong></td>
<td><p><strong>定义</strong>：企业对外使用的名称（如有）。</p>
<p><strong>格式</strong>：文本输入；长度≤100 个字符。</p>
<p>错误文案：<em>Please enter a name within 100 characters.</em></p></td>
</tr>
<tr class="even">
<td>3</td>
<td><strong>Company Registration Number</strong></td>
<td><p><strong>定义</strong>：公司注册号。</p>
<p><strong>格式</strong>：文本输入。</p>
<p><strong>规则</strong>：仅允许数字、字母、连字符 -、下划线 _、点号 . 与空格；其它字符均判为无效。</p>
<p>错误文案：<em>Please use only letters, numbers, and the symbols -, /, ().</em></p></td>
</tr>
<tr class="odd">
<td>4</td>
<td><strong>Date of Incorporation</strong></td>
<td><p><strong>定义</strong>：公司成立日期。</p>
<p><strong>格式</strong>：日期选择。</p></td>
</tr>
<tr class="even">
<td>5</td>
<td><strong>Jurisdiction of Incorporation</strong></td>
<td><p><strong>定义</strong>：注册司法辖区（国家/地区）。</p>
<p><strong>格式</strong>：下拉选择，可进行搜索。</p>
<p><strong>规则</strong>：使用 <strong>ISO 3166-1</strong> 国家/地区列表；默认根据当前 IP 所在地区预选。</p></td>
</tr>
<tr class="odd">
<td>6</td>
<td><strong>Legal Form / Entity Type</strong></td>
<td><p><strong>定义</strong>：企业法律形态（如 Ltd/LLC）。</p>
<p><strong>格式</strong>：下拉选择＋（必要时）补充文本。</p>
<p><strong>规则</strong>：详见下方说明/选项配置。</p></td>
</tr>
</tbody>
</table>

**Legal Form / Entity Type 说明**：

下拉列表：

Private Limited Company（Ltd / Pte. Ltd.）

Public Limited Company（PLC）

Partnership

Sole Proprietorship

Non-profit (CLG/Charity/Foundation)

Others

**当选择Others时，下方出现填写栏，填写具体实体类型；**

若未填写，则填写区域标红，并且弹出错误文案： Please specify the entity type.

若填写超过50字符，则弹出错误文案：Please keep under 50 characters.

> <img src="kyb_sdk_files/media/image13.png" style="width:5.75in;height:0.4375in" />

3.1.2.3.2 **Business Profile**

**说明**：补充企业**通信地址、行业分类、业务概述、联系方式**及**链上身份**，用于合规分层与后续联系、上链证明。

字段表：

<table>
<colgroup>
<col style="width: 5%" />
<col style="width: 16%" />
<col style="width: 77%" />
</colgroup>
<tbody>
<tr class="odd">
<td>序号</td>
<td>字段</td>
<td>说明</td>
</tr>
<tr class="even">
<td>7</td>
<td><strong>Registered Business Address</strong></td>
<td><p><strong>定义</strong>：公司注册地址（含街道/城市/邮编等完整信息）</p>
<p><strong>格式</strong>：文本输入；长度 ≤ 200 个字符。</p>
<p><strong>规则</strong>：按本地邮政格式填写，可与所选国家/地区联动。</p>
<p>错误文案：<em>Please enter an address within 200 characters</em></p></td>
</tr>
<tr class="odd">
<td>8</td>
<td><strong>Industry Classification</strong></td>
<td><p><strong>定义</strong>：公司所属行业分类。</p>
<p><strong>格式</strong>：下拉选择。</p>
<p><strong>规则</strong>：详见下方说明（内部行业字典/映射规则）。</p></td>
</tr>
<tr class="even">
<td>9</td>
<td><strong>Business Description</strong></td>
<td><p><strong>定义</strong>：企业的主营业务与服务描述。</p>
<p><strong>格式</strong>：多行文本输入；长度 ≤ 500 个字符。</p>
<p>错误文案：<em>Please enter a description within 500 characters</em></p></td>
</tr>
<tr class="odd">
<td>10</td>
<td><strong>Contact Phone Number</strong></td>
<td><p><strong>定义</strong>：公司联系电话（含区号）。</p>
<p><strong>格式</strong>：文本输入。</p>
<p><strong>规则</strong>：</p>
<p>按 <strong>E.164</strong> 规范（+国家码+本地号）；使用 <em>libphonenumber</em> 按所选国家校验（如适用）。</p>
<p>国家号码填写最多三位字符；</p>
<p>错误文案：</p>
<p><em>Please enter a valid phone number.WW</em></p>
<p><em>Please enter a valid country code.</em></p></td>
</tr>
<tr class="even">
<td>11</td>
<td><strong>Contact Email Address</strong></td>
<td><p><strong>定义</strong>：公司联系邮箱。</p>
<p><strong>格式</strong>：文本输入。</p>
<p><strong>规则</strong>：通用邮箱格式即可（建议企业域名邮箱）。</p>
<p>错误文案：<em>Please enter a valid email address</em></p></td>
</tr>
<tr class="odd">
<td>12</td>
<td><strong>Company Website (URL)</strong></td>
<td><p><strong>定义</strong>：公司官网地址。</p>
<p><strong>格式</strong>：文本输入。</p>
<p><strong>规则</strong>：必须以 <strong>https://</strong> 或 <strong>http://</strong> 开头，并校验 URL 合法性。</p>
<p>错误文案：<em>Please enter a valid website URL starting with http:// or https://</em></p></td>
</tr>
<tr class="even">
<td><del>13</del></td>
<td><strong><del>Business Wallet Address</del></strong></td>
<td><p><del><strong>定义</strong>：企业链上业务/收款钱包地址。</del></p>
<p><del><strong>式</strong>：<strong>WalletConnect</strong> 扫码授权获取（或粘贴地址，视产品实际）。</del></p>
<p><del><strong>规则</strong>：详见下方说明</del></p></td>
</tr>
</tbody>
</table>

**Industry Classification 说明**：

下拉列表：

使用ISIC规则，详情请见**3.1.2.3.2.1【ISIC规则表】**，使用表中大类作为下来选择；

做底部添加选项Others；

可进行搜索；

**当选择Others时，下方出现填写栏，填写具体实体类型；**

若未填写，则填写区域标红，并且弹出错误文案： Please specify the industry classification.

若填写超过50字符，则弹出错误文案：Please keep under 50 characters.

> <img src="kyb_sdk_files/media/image14.png" style="width:5.75in;height:0.92708in" />

3.1.2.3.2.1 **ISIC规则表：**

|      |                                                                                                                            |                                                          |
|------|----------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------|
| 代码 | 大类名称（英文）                                                                                                           | 中文说明                                                 |
| A    | Agriculture, forestry and fishing                                                                                          | 农业、林业和渔业                                         |
| B    | Mining and quarrying                                                                                                       | 采矿和采石                                               |
| C    | Manufacturing                                                                                                              | 制造业                                                   |
| D    | Electricity, gas, steam and air conditioning supply                                                                        | 电力、燃气、蒸汽和空调供应                               |
| E    | Water supply; sewerage, waste management and remediation activities                                                        | 水供应；污水处理、废物管理及修复活动                     |
| F    | Construction                                                                                                               | 建筑业                                                   |
| G    | Wholesale and retail trade; repair of motor vehicles and motorcycles                                                       | 批发和零售业；机动车辆和摩托车修理                       |
| H    | Transportation and storage                                                                                                 | 交通运输和仓储                                           |
| I    | Accommodation and food service activities                                                                                  | 住宿和餐饮业                                             |
| J    | Information and communication                                                                                              | 信息和通信                                               |
| K    | Financial and insurance activities                                                                                         | 金融和保险业                                             |
| L    | Real estate activities                                                                                                     | 房地产业                                                 |
| M    | Professional, scientific and technical activities                                                                          | 专业、科学和技术活动                                     |
| N    | Administrative and support service activities                                                                              | 行政和支持服务活动                                       |
| O    | Public administration and defence; compulsory social security                                                              | 公共管理和国防；强制性社会保障                           |
| P    | Education                                                                                                                  | 教育                                                     |
| Q    | Human health and social work activities                                                                                    | 卫生和社会工作                                           |
| R    | Arts, entertainment and recreation                                                                                         | 艺术、娱乐和休闲                                         |
| S    | Other service activities                                                                                                   | 其他服务活动                                             |
| T    | Activities of households as employers; undifferentiated goods- and services-producing activities of households for own use | 作为雇主的家庭活动；为自身使用而生产的未加区分的家庭活动 |
| U    | Activities of extraterritorial organizations and bodies                                                                    | 域外组织和机构的活动                                     |

~~**Business Wallet Address 说明**：~~

~~左侧下拉列表：~~

~~展示区块链网络，包含图标与网络名~~

~~展示网络：Polygon, Base, TON, Solana, Kaia, Plume, Manta, BounceBit, Arbitrum, Neutron, BNB Smart CHain, Ronin, X Layer, Ethereum~~

~~右侧连接钱包按钮~~

~~点击 Connect with WalletConnect 按钮，展示WalletConnect中二维码，进行连接钱包；~~

~~钱包完成连接后，右侧按钮展示其完整钱包地址；~~

~~鼠标悬浮，显示如下图**【鼠标悬浮样式】**；~~

~~鼠标点击，断开钱包连接；~~

<table>
<colgroup>
<col style="width: 60%" />
<col style="width: 40%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong><del>【原型图】 - 连接钱包模块</del></strong></p>
<p><img src="kyb_sdk_files/media/image15.png" style="width:3.28125in;height:0.88542in" /></p></td>
<td><p><strong><del>【原型图】 - 连接钱包按钮</del></strong></p>
<p><img src="kyb_sdk_files/media/image16.png" style="width:2.125in;height:0.29167in" /></p>
<p><strong><del>【原型图】 - 连接完毕样式</del></strong></p>
<p><img src="kyb_sdk_files/media/image17.png" style="width:2.125in;height:0.23958in" /></p>
<p><strong><del>【原型图】 - 鼠标悬浮样式</del></strong></p>
<p><img src="kyb_sdk_files/media/image18.png" style="width:2.125in;height:0.23958in" /></p></td>
</tr>
</tbody>
</table>

3.1.2.4 **步骤-2：填写UBO信息**

<img src="kyb_sdk_files/media/image19.png" style="width:5.75in;height:3.22917in" />

<img src="kyb_sdk_files/media/image20.png" style="width:5.75in;height:14.64583in" />

**页面说明：**该页面用于收集企业的 **最终受益所有人（UBO）** 和 **高级管理人员（Senior Management Official）** 信息，以满足 KYB 合规要求。包括：

企业股权结构中自然人的直接持股与间接持股比例；

企业中具备最终控制权或关键职位的管理层信息（如 CEO、CFO、董事长等）。

**顶部页面描述**

上方文案简单介绍了此页面功能，需要注意，文中10%的百分比为Dashboard中配置字段，需要按照Dashboard所配置选项进行展示（仅有10%或者25%）；

交互逻辑：

Continue 按钮：

默认情况时为不可点击状态；

点击后，先校验所有的填写选项

校验成功，进入 **3.1.2.4 【步骤-3：获取KYC信息】**；

若校验失败，则在相应校验失败的地方标红并且出现错误文案；

校验规则：

若必填字段没有填写，则相应地方标红，并且下方出现红色文案：This field is required.

其余校验规则见下方详情；

3.1.2.4.1 **Company Ownership Structure**

【原型图】- 填写UBO初始状态

<img src="kyb_sdk_files/media/image21.png" style="width:5.75in;height:10.20833in" />

**板块说明：**用于收集企业 **最终受益所有人（UBO）** 的身份信息和股权占比，大于**相应对应值**的个体需要填写，包括直接持股和通过中间实体持有的间接持股。

**相应对应值**：Dashboard当中可以设置其值有10%和25%两种选项，Widget中文案需要与选项同步。

**交互说明：**

初始状态下，展示一张**UBO填写卡片**，且卡片中间接持股板块不展示；

点击 Add Individual 按钮增加一张**UBO填写卡片**；

UBO卡片最多支持10张，若已有10张，再次点击按钮，则显示下列toast文案：

> <img src="kyb_sdk_files/media/image22.png" style="width:5.75in;height:0.25in" />

|                                                                                                                                             |
|---------------------------------------------------------------------------------------------------------------------------------------------|
| 所有UBO持有股份之和必须小于等于100%，若大于100%，则整体页面标红，并且上方弹出toast错误文案：The total UBO ownership must be less than 100%. |

<img src="kyb_sdk_files/media/image23.png" style="width:5.75in;height:0.25in" />

3.1.2.4.1.1 **UBO填写卡片**

**【原型图】- UBO填写卡片**

<img src="kyb_sdk_files/media/image24.png" style="width:5.75in;height:8.66667in" />

**卡片说明**：一张填写卡片代表的是一个UBO的身份信息，包括其基本信息与持股比例信息**；**

**交互说明：**

x 按钮：

点击后，弹出是否确认删除弹窗

点击Cancel：取消删除

点击Delete：删除卡片

> <img src="kyb_sdk_files/media/image25.png" style="width:5.75in;height:2.72917in" />

|                                                                                  |
|----------------------------------------------------------------------------------|
| **UBO与SMO的卡片至少需要留一张**，若两者加起来只剩下一张，则**隐藏删除卡片按钮** |

3.1.2.4.1.1.1 **基本身份信息填写**

<table>
<colgroup>
<col style="width: 11%" />
<col style="width: 10%" />
<col style="width: 15%" />
<col style="width: 40%" />
<col style="width: 21%" />
</colgroup>
<tbody>
<tr class="odd">
<td>字段名称</td>
<td>字段说明</td>
<td>类型</td>
<td>填写规则与交互逻辑</td>
<td>错误文案</td>
</tr>
<tr class="even">
<td>First Name</td>
<td>受益所有人的名字</td>
<td>文本输入</td>
<td>字符长度不得超过50个字符</td>
<td><em>Please keep under 50 characters.</em></td>
</tr>
<tr class="odd">
<td>Last Name</td>
<td>受益所有人的姓氏</td>
<td>文本输入</td>
<td>字符长度不得超过50个字符</td>
<td><em>Please keep under 50 characters.</em></td>
</tr>
<tr class="even">
<td>Middle Name</td>
<td>受益所有人中间名</td>
<td>文本输入</td>
<td>字符长度不得超过50个字符</td>
<td><em>Please keep under 50 characters.</em></td>
</tr>
<tr class="odd">
<td>Date of Birth</td>
<td>出生日期</td>
<td>日期选择</td>
<td><p>使用日期选择器进行单选日期，日期范围为当前时间前一天之前的时间；</p>
<p>若选择的日期计算出来的真实年龄小于18岁，则显示错误文案</p></td>
<td>The individual must be 18 or older.</td>
</tr>
<tr class="even">
<td>Citizenship</td>
<td>国籍</td>
<td>下拉选择</td>
<td><p>使用ISO 3166-1 列表</p>
<p>默认使用占位符：Please Select</p>
<p>支持搜索</p></td>
<td>--</td>
</tr>
<tr class="odd">
<td>Position</td>
<td>职位</td>
<td>下拉选择 / 文本</td>
<td>见下方说明</td>
<td>--</td>
</tr>
<tr class="even">
<td>Control Type</td>
<td>控制类型</td>
<td>下拉选择</td>
<td><p>控制类型：</p>
<p>Ownership</p>
<p>Voting</p>
<p>Management</p>
<p>默认选择Ownership</p></td>
<td>--</td>
</tr>
</tbody>
</table>

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="odd">
<td><img src="kyb_sdk_files/media/image26.png" style="width:2.70833in;height:0.71875in" /></td>
<td><p>Position 职位说明：</p>
<p>默认使用占位符：Please Select</p>
<p>职位选项：</p>
<p>Board Chair / Chairman</p>
<p>Director</p>
<p>Company Secretary</p>
<p>Chief Executive Officer (CEO)</p>
<p>Chief Operating Officer (COO)</p>
<p>Chief Financial Officer (CFO)</p>
<p>Chief Technology Officer (CTO)</p>
<p>Chief Compliance Officer (CCO)</p>
<p>General Counsel</p>
<p>Regional Head / Business Head</p>
<p>Beneficial Owner</p>
<p>Other</p>
<p><strong>Others 交互逻辑</strong>：</p>
<p>在Others选项右面，会显示填写框，需要在下拉选项中填写后才能选择</p></td>
</tr>
</tbody>
</table>

3.1.2.4.1.1.2 **持股比例信息填写**

<table>
<colgroup>
<col style="width: 28%" />
<col style="width: 71%" />
</colgroup>
<tbody>
<tr class="odd">
<td><strong>字段</strong></td>
<td>说明</td>
</tr>
<tr class="even">
<td><strong>总持股（Ownership Percentage）</strong></td>
<td><p>右侧由系统根据直接 + 间接自动计算出来总持股百分比</p>
<p>计算公式：</p>
<blockquote>
<p><span class="math inline">$
\backslash text\{ Ultimate\ Ownership\ \}\backslash\%\ \backslash; = \backslash;\ \backslash text\{ Direct\ Ownership\ \}\backslash\%\ \backslash; + \backslash;
\backslash sum\_\{ k = 1\}\hat{}\{ n\}\backslash Bigl(\backslash text\{ Individual's\ in\ Intermediary\}\_ k\ \backslash times
\backslash text\{ Intermediary\}\_ k\ \backslash text\{\ in\ company\ \}\backslash\%\backslash Bigr)

$</span></p>
</blockquote>
<p>若无数据或者为0时，显示为 --</p>
<p>交互逻辑：</p>
<p>总持股结果在输入直接持股/间接持股输入框失焦后计算。</p>
<p><strong>若计算结果大于100%则整个模块标红；</strong></p>
<p>小数点显示规则：</p>
<p>显示四舍五入，保留两位小数点。</p>
<p>存储时保留全小数点。</p></td>
</tr>
<tr class="odd">
<td><strong>直接持股（Direct Ownership）</strong></td>
<td><p>用户手动输入该自然人在目标公司中的直接持股比例（%）。</p>
<p>校验：必须为数值，范围 0–100。</p>
<p>校验失败：</p>
<p>失焦检测；</p>
<p>填写框周围标红；</p>
<p>错误文案：Invalid Value.</p></td>
</tr>
<tr class="even">
<td><strong>间接持股（Indirect Ownership）</strong></td>
<td><p>用户点击 Add Intermediary Path 添加中间实体；</p>
<p>默认情况下不加任何中间实体填写表；</p>
<p>下列三个字段均需要填写；</p>
<p>输入：</p>
<p><strong>Intermediary Entity Name</strong>（中间实体名称）</p>
<p><strong>Individual’s % in Intermediary</strong>（自然人持有中间实体股份 %）</p>
<p><strong>Intermediary’s % in Company</strong>（中间实体持有目标公司股份 %）</p>
<p>支持添加多个中间实体，累计结果。</p>
<p>右上角的 x 将此简介持股选项删除；</p></td>
</tr>
</tbody>
</table>

**填写规范与错误校验：**

<table>
<colgroup>
<col style="width: 21%" />
<col style="width: 32%" />
<col style="width: 46%" />
</colgroup>
<tbody>
<tr class="odd">
<td>类型</td>
<td>校验规则</td>
<td>失败文案</td>
</tr>
<tr class="even">
<td>百分数填写</td>
<td><p>校验：必须为数值，范围 0–100；</p>
<p>不做小数点位数限制</p>
<p>失焦校验；</p></td>
<td>Invalid Value.</td>
</tr>
<tr class="odd">
<td>实体名称填写</td>
<td><p>校验：小于160个字符；</p>
<p>失焦校验；</p></td>
<td>Intermediary entity name is too long. Please keep under 160 characters.</td>
</tr>
<tr class="even">
<td>直接持股</td>
<td><p>当没有间接持股卡片时</p>
<p>直接持股栏必填</p>
<p>当有间接持股卡片时</p>
<p>直接持股栏选填</p></td>
<td>This field is required.</td>
</tr>
<tr class="odd">
<td>间接持股栏</td>
<td>有间接持股卡片，则三个填写项全部必填</td>
<td>This field is required.</td>
</tr>
</tbody>
</table>

3.1.2.4.2 **Senior Management Official**

【原型图】- SMO展开状态

<img src="kyb_sdk_files/media/image27.png" style="width:5.75in;height:4.46875in" />

**板块说明：当没有自然人直接或间接持股 ≥相应对应值，或监管要求时，需补充企业 高级管理人员 信息。**

**交互说明：**

初始状态下，不展示**SMO填写卡片**；

点击 Add Individual 按钮增加一张**SMO填写卡片**；

3.1.2.4.2.1 **SMO填写卡片**

**【原型图】-SMO填写卡片**

<img src="kyb_sdk_files/media/image28.png" style="width:5.75in;height:3.32292in" />

**卡片说明**：一张填写卡片代表的是一个SMO的身份信息；

**交互说明：**

右上角删除 按钮：

点击后，删除该卡片，与UBO删除卡片交互逻辑一致；

信息填写逻辑与UBO中 **3.1.2.4.1.1.1 - 【基本身份信息填写】**一致

3.1.2.5 **步骤-3：获取KYC信息**

<img src="kyb_sdk_files/media/image29.png" style="width:5.75in;height:3.22917in" />

<img src="kyb_sdk_files/media/image30.png" style="width:5.75in;height:6.71875in" />

**页面说明：**该页面用于验证企业最终受益所有人（UBO）的身份信息。系统会展示每位控制人（Controller）的卡片，包含基础信息、身份验证状态，并提供启动或继续验证的按钮。用户可通过 **扫描二维码在移动端继续** 完成验证。

**KYC卡片说明**：将步骤-2 中**所有UBO与SMO的信息**展示在此；

**KYC卡片元素**：

**Name**：受益所有人姓名，与步骤-2中信息对应；

**Citizenship**：国籍，与步骤-2中信息对应；

**Position**：职位，与步骤-2中信息对应；

**状态标签**：标识当前验证状态；

**Start Identity Verification按钮**：启动或继续身份验证；

**状态标签说明**：如下表所示：

|                             |                                                                                  |
|-----------------------------|----------------------------------------------------------------------------------|
| 状态                        | 说明                                                                             |
| **Not Started（灰色）**     | 尚未开始验证流程                                                                 |
| **In Progress（蓝色）**     | 已发起验证，等待用户提交或完成（以用户在完PoC登录完毕这一时刻，变为In Progress） |
| **Submitted（绿色）**       | 用户已提交身份信息，等待系统/人工审核（以用户完成PoA这一时刻，变为Submitted）    |
| **Action Required（黄色）** | 验证未通过或需补充资料，用户需重新提交                                           |

状态更新补充说明：

KYB端进行轮询查询状态，间隔5秒查询一次

轮询360次停止

**按钮逻辑**

**左上角返回按钮**

返回到**3.1.2.4 【步骤-2：填写UBO信息】**

|                                                                                                                                              |
|----------------------------------------------------------------------------------------------------------------------------------------------|
| 若在返回步骤 2 后，修改了某个 UBO 的**姓名、出生日期或国籍**中的任一字段，则步骤 3 中对应的 KYC 和 PoA 需重新进行，状态将重置为 **未开始**。 |

**Start Identity Verification 按钮**

每张卡片所打开的二维码均不一致，扫描结果需要与对应卡片进行一一对应；

点击逻辑：

点击后，弹出进行PoC的二维码，进行身份验证；

PoC身份验证完毕后，按钮文案更改为：Start Address Verification

点击Start Address Verification，弹出进行PoA的二维码，进行文件上传操作；

**Continue 按钮**

默认情况下为置灰状态，不可点击；

只有**所有人员的KYC状态为 Submitted**时，Continue按钮变为**可点击状态**；

|                                                                                        |                                                                                        |
|----------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------|
| <img src="kyb_sdk_files/media/image31.png" style="width:2.70833in;height:3.70833in" /> | <img src="kyb_sdk_files/media/image32.png" style="width:2.70833in;height:3.70833in" /> |

**QR Code 验证**

二维码失效期：2分钟

进行PoC二维码：

标题显示为：**Scan To Start Identity Verification**

下方显示需要做KYC的姓名；

扫描二维码后，进入**3.1.2.5.1.1【进行PoC】**

进行PoA二维码：

标题显示为：**Scan To Start Address Verification**

下方显示需要做PoA的姓名；

扫描二维码后，进入**3.1.2.5.1.2【进行PoA】**

上方两个二维码均提供 **Copy link** 功能，复制验证链接。

整体流程顺序与按钮状态标签表：

|                                |           |             |
|--------------------------------|-----------|-------------|
| 步骤                           | 按钮样式  | 状态        |
| 没有任何操作                   | Step1     | Not Started |
| 点击Step 1 按钮并且扫码进入PoC | Step1     | Not Started |
| 调用PoC SDK的时候              | Step1     | In Progress |
| PoC登陆后，PoC并未完成         | Step1     | In Progress |
| PoC登陆后，PoC状态为已完成     | Step2     | In Progress |
| 点击Step 2 按钮并且扫码进入PoA | Step2     | In Progress |
| PoA 登录完成                   | Step2     | In Progress |
| PoA登陆后，PoA并未完成         | Step2     | In Progress |
| PoA登陆后，PoA状态为已完成     | Completed | Submitted   |

3.1.2.5.1 **移动端操作**

|                                                                                                                                                    |
|----------------------------------------------------------------------------------------------------------------------------------------------------|
| 一下PoC，PoA操作与正常PoA，PoC的逻辑一致，均进行 数据获取，发行凭证，身份验证三步骤。此期将默认配置一套KYC验证方案（使用**不走验证的商户方案**）； |

3.1.2.5.1.1 **进行PoC**

<table>
<colgroup>
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><img src="kyb_sdk_files/media/image33.png" style="width:0.97917in;height:2.125in" /></p>
<p><img src="kyb_sdk_files/media/image34.png" style="width:0.97917in;height:2.125in" /></p></td>
<td><p><img src="kyb_sdk_files/media/image35.png" style="width:0.97917in;height:2.125in" /></p>
<p><img src="kyb_sdk_files/media/image36.png" style="width:0.97917in;height:2.125in" /></p></td>
<td><p><img src="kyb_sdk_files/media/image37.png" style="width:0.97917in;height:2.125in" /></p>
<p><img src="kyb_sdk_files/media/image38.png" style="width:0.97917in;height:2.125in" /></p></td>
<td><p><img src="kyb_sdk_files/media/image39.png" style="width:0.97917in;height:2.125in" /></p>
<p><img src="kyb_sdk_files/media/image40.png" style="width:0.97917in;height:2.125in" /></p></td>
<td><p><img src="kyb_sdk_files/media/image41.png" style="width:0.97917in;height:2.125in" /></p>
<p><img src="kyb_sdk_files/media/image42.png" style="width:0.97917in;height:2.125in" /></p></td>
</tr>
</tbody>
</table>

**操作说明**：当用户扫描Identity Verification的二维码时，登录完毕后，将状态设置为**In Progress** 状态。进行对应的h5 KYC操作（仅有PoC）；

**页面说明**：该流程用于验证用户身份信息，通过 OCR 识别政府签发的身份证件并比对 **UBO 提交的信息**，并用人脸识别进行活体检测。 整体流程与此前 PoC 一致，但在 **OCR 校验**处增加了姓名，国籍，生日三个字段的对比。

**交互说明**：

**Step 1 登录流程**

登录流程与先前KYC Widget登录流程一致；

若出现老用户（有KYC信息）则跳过OCR+人脸，进入授权页面；

**Step 2 扫描证件**

此处与先前扫描证件一致

**Step 3 系统校验（新增）**

**字段比对**

在最终确认页，系统需对以下字段进行一致性比对：

姓名（Full Name）

国籍（Citizenship）

出生日期（Date of Birth）

若三者中有任意字段不一致：

对应字段标红；

在页面下方展示错误文案：  
**“The information provided does not match your UBO submission. Please rescan and submit again”**

**OCR 失败**

若有字段未能识别（显示 -- 或空值）：

页面下方展示错误文案：  
**“We failed to recognize the information on your document. Please try again.”**

**Step 4 用户确认**

用户需勾选同意隐私政策与用户协议；

按钮交互：

**Rescan**：返回重新扫描证件；

**Continue**：若所有字段有效且与 UBO 信息一致，则进入下一步。

**Step 5 活体验证**

用户进行扫脸活体检测，与之前PoC流程一致

成功验证后，回到Widget进行验证授权；

**Step 6 验证授权**

进行ZKP生成，并且用户进行授权

授权完成后，整个流程完成。

KYB Widget中显示点击完成PoA

**特殊调整**

**OCR 校验**：增加证件所属国家与 UBO 国家一致性校验。

**最终确认**：若 **姓名 / 国家 / 年龄** 与 UBO 不一致 → 标红 + 错误文案。

**识别失败**：若字段缺失 → 错误文案提醒。

**数据处理**：

以 KYB_ID ↔ Person_ID 建立一对多关联，覆盖 UBO/SMO/授权签署人等角色。

在后续的后台管理系统当中，需要在对应的KYB中显示其对应人员的KYC状态与解密按钮。

3.1.2.5.1.2 **进行PoA**

<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><img src="kyb_sdk_files/media/image43.png" style="width:1.75in;height:3.78125in" /></p>
<p><img src="kyb_sdk_files/media/image44.png" style="width:1.75in;height:3.78125in" /></p></td>
<td><p><img src="kyb_sdk_files/media/image43.png" style="width:1.75in;height:3.78125in" /></p>
<p><img src="kyb_sdk_files/media/image44.png" style="width:1.75in;height:3.78125in" /></p></td>
<td><p><img src="kyb_sdk_files/media/image45.png" style="width:1.75in;height:3.78125in" /></p>
<p><img src="kyb_sdk_files/media/image46.png" style="width:1.75in;height:3.78125in" /></p></td>
</tr>
</tbody>
</table>

**操作说明**：当用户扫描zkProof-of-Address的二维码时，。进行对应的h5 PoA操作；

**页面说明：**该流程用于验证用户的 **居住地址信息**，通过 OCR 识别**银行账单、水电单、租赁合同、税单**文件，并与 **PoC 提交的信息** 做一致性校验。流程与原本 PoA 基本一致，但在 **姓名比对、字段校验和错误提示** 上有调整。

**交互说明**

**Step 1 登录流程**

登录流程与先前PoA Widget登录流程一致；

若出现老用户（有PoA信息）则跳过OCR，进入授权页面；

**Step 2 扫描/上传文件**

此步骤与先前PoA逻辑一致；

**Step 3 系统校验**

校验部分与原有PoA逻辑一致，仅展示错误页面不一致；

**姓名比对**

OCR 提取的姓名必须与 PoC 中的姓名一致；

若不一致，标红，并显示错误文案：  
**“The information provided does not match your citizenship proof. Please rescan and submit again.”**

**字段缺失**

若 OCR 未能识别出某些字段（如姓名/国家/地址为空）：

页面显示错误文案：  
**“We failed to recognize the information on your document. Please try again.”**

**Step 4 用户确认**

与先前PoA逻辑一致；

成功验证后，回到Widget进行验证授权；

**Step 5 验证授权**

进行ZKP生成，并且用户进行授权

授权完成后，整个流程完成。

KYB Widget中所有过程完成，状态改为 Submitted ；

在授权时，需要检测PoA使用的邮箱是否与KYC使用的邮箱是否一致，若不一致则显示下方的错误页面

<img src="kyb_sdk_files/media/image47.png" style="width:1.63542in;height:3.54167in" />

特殊调整总结

OCR 需比对 **PoA 姓名** 与 **PoC 姓名**。

舍弃原先关于「PoA 姓名不一致」的旧文案，用统一错误提示替代。

最终确认时，若 **姓名** 与 PoC 不一致 → 标红 + 错误文案：  
**“The information above does not match your UBO submission. Please rescan.”**

若有字段未识别 → 错误文案：  
**“We failed to recognize the information on your document. Please try again.”**

数据处理与上方PoC当中的数据处理相同；

3.1.2.6 **步骤-4：上传相关文件**

<table>
<colgroup>
<col style="width: 40%" />
<col style="width: 60%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><img src="kyb_sdk_files/media/image48.png" style="width:2.125in;height:5.55208in" /></p>
<p><img src="kyb_sdk_files/media/image49.png" style="width:2.125in;height:0.48958in" /></p>
<p><img src="kyb_sdk_files/media/image50.png" style="width:2.125in;height:0.59375in" /></p></td>
<td><p><strong>页面说明</strong>：用于收集企业的<strong>设立、登记、股权、治理、地址与税务</strong>等核心文件，仅用于 <strong>Know Your Business (KYB)</strong> 尽调与持续合规检查。页面提供 9 个上传卡片，对应各类材料；必填项以 * 标注。需要根据Dashboard配置进行展示；</p>
<p><strong>交互逻辑</strong>：</p>
<p>Continue 按钮：</p>
<p>默认状态为不可点击状态；</p>
<p>当所有必填文件填写完毕时，按钮转换为不可点击状态；</p>
<p><strong>文件上传</strong>：</p>
<p><strong>选择文件</strong></p>
<p>初次选择</p>
<p>每个材料都有独立的<strong>上传卡片</strong>。</p>
<p>支持两种入口：</p>
<p><strong>Drag &amp; drop</strong> 到虚线区域；</p>
<p>点击 <strong>“click to upload”</strong> 或<strong>加号「＋」缩略框</strong>打开系统文件选择器。</p>
<p><strong>接受格式</strong>：PDF / JPG / PNG；<strong>单文件 ≤ 20 MB</strong>。</p>
<p>增加文件上传</p>
<p>卡片支持<strong>多文件上传</strong>（用于含多页/多张证明的场景）；</p>
<p><del>成功后以<strong>缩略图</strong>方式展示；文件名显示在缩略图下方；</del></p>
<p>卡片内始终保留一个＋按钮，用于继续追加文件；</p>
<p>若这个框中已经上传了10个文件，则隐藏 + 按钮</p>
<p>缩略图从左到右按上传时间排序；不支持手动排序；</p>
<p><strong>删除与替换</strong></p>
<p>鼠标悬浮缩略图，显示<strong>删除图标（×）；</strong></p>
<p>点击<strong>删除图标（×）</strong>即从该卡片移除该文件。</p>
<p>删除后若卡片文件数为 0，则回到未上传态（显示 Drag &amp; drop 提示）。</p>
<p><strong>下载上传后的文件</strong></p>
<p>说明：因上传后，用户有可能会要确认所上传的文件，从而需要增加下载功能</p>
<p>交互逻辑：</p>
<p>鼠标悬浮后，下方显示文件全名与下载按钮。</p>
<p>点击文件全名或下载按钮，下载该文件。</p>
<p><strong>校验与错误</strong></p>
<p>若出现以下错误，则弹出相应的toast错误提示：</p>
<p>类型不符：File type not supported. Please upload PDF/JPG/PNG.</p>
<p>体积超限：File exceeds 20 MB. Please upload a smaller file.</p>
<p>重复文件（同名）：This file looks duplicated.</p>
<p>若有必填项没有填写：</p>
<p>没有填写的地方用红框框起</p>
<p>文案：Submission failed. Please complete all required fields before submitting.</p></td>
</tr>
</tbody>
</table>

所需文件与说明：（表\*号为必填选项）

|     |                                                         |                                                                           |                                           |
|-----|---------------------------------------------------------|---------------------------------------------------------------------------|-------------------------------------------|
| \#  | 文件名称                                                | 目的/内容                                                                 | 关键要点                                  |
| 1   | Certificate of Incorporation \*                         | 证明企业**合法设立**（含注册号、日期）                                    | 官方签发版本；全页清晰、含印章/签名       |
| 2   | Business Registration Certificate \*                    | 地方**营业/登记许可证**（显示注册/登记号与有效期，如适用）                | 有效期内；与注册证信息一致                |
| 3   | Articles of Association / Bylaws \*                     | **公司章程/细则**（治理、股本、决策规则）                                 | 当前有效版本；如有修订附修订页            |
| 4   | Register of Directors \*                                | **董事/高管名册**（姓名、角色、到任日期；由公司或登记机关出具）           | 最近更新版本；与章程/备案一致             |
| 5   | Register of Shareholders \*                             | **股东名册**（持有人、股份类别、持股比例；含间接持有时的说明）            | 需能对应 UBO 计算；如有受托/代持需标注    |
| 6   | Ownership & Controller and UBO Declaration \*           | **股权/控制结构图** + **UBO 声明**（列明全部 Ultimate Beneficial Owners） | 图示直/间接路径与比例；UBO 声明需签字     |
| 7   | Board Resolution (onboarding & signatory authorization) | **董事会决议**（确认本次对接/开户并授权**签字人**）                       | 含决议日期、签署页、授权范围              |
| 8   | Proof of Registered Address                             | **注册地址证明**（如水电账单、银行信、政府函）                            | 显示**法定名称与地址**；通常**近 3 个月** |
| 9   | Tax Registration / Tax Identification Evidence          | **税务登记/税号证明**（如 VAT/GST/TIN）                                   | 清晰显示实体名称与**税号**                |

以上所需文件需按照dashboard配置；

3.1.2.7 **步骤-5：完成页面**

设计稿 - 【完成页面】

<img src="kyb_sdk_files/media/image51.png" style="width:5.75in;height:3.22917in" />

**页面说明**：当用户完成并提交全部 **KYB** 信息与必需文件后，弹出**提交成功**确认页。页面用于：

告知已收到材料并**进入合规审核**；

告知**结果通知邮箱**；

作为提交后的**流程终点**。

左上角返回按钮取消

系统动作（后台）

创建审核任务并进入队列（状态：Info Submited）。

向 用户所注册账号的邮箱 发送**确认接收**邮件（模板见下）。

<img src="kyb_sdk_files/media/image52.png" style="width:5.75in;height:3.22917in" />

邮件中参数：

contact_name: 使用Step 1中的**Registered Legal Name；**

notify_email: 用户注册登录时用的邮箱；

...: 使用 contact@zk.me

3.2 **Widget 集成SDK**

背景说明：商户在集成我们的Widget时，是通过SDK来进行集成在商户的网页上面的。所以需要将我们的Widget封装在SDK当中。在封装时有一些产品逻辑需要规定。

3.2.1 **商户接入流程**

3.2.1.1 **商户接入SDK流程**

结构图：

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td>flowchart LR<br />
subgraph UserLayer[End User]<br />
U[User]<br />
end<br />
<br />
subgraph MerchantLayer[Merchant Side]<br />
DApp[Merchant DApp Frontend]<br />
BE[Merchant Backend]<br />
end<br />
<br />
subgraph ZkMeLayer[zkMe Side]<br />
SDK[zkMe KYB SDK]<br />
W[KYB Widget]<br />
S[zkMe KYB Services]<br />
end<br />
<br />
%% 用户侧<br />
U --&gt;|点击「开始企业验证」| DApp<br />
<br />
%% 前端与 SDK / Widget<br />
DApp --&gt;|调用 verifyKybWithZkMeServices&lt;br/&gt;初始化 ZkMeKybWidget / launch| SDK<br />
SDK --&gt;|渲染与控制| W<br />
<br />
%% 商户前后端<br />
DApp &lt;--&gt;|HTTP 请求| BE<br />
BE --&gt;|getAccessToken 等接口| S<br />
S --&gt; BE<br />
<br />
%% SDK / Widget 与 zkMe 服务<br />
W --&gt;|提交 KYB 表单数据| S<br />
SDK --&gt;|查询 KYB 状态与结果| S<br />
S --&gt;|返回 KYB 状态| SDK<br />
SDK --&gt;|事件回调 kybFinished 和 close| DApp</td>
</tr>
</tbody>
</table>

泳道图：

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td>sequenceDiagram<br />
    participant U as User<br />
    participant FE as Merchant DApp (Frontend)<br />
    participant SDK as zkMe KYB SDK<br />
    participant BE as Merchant Backend<br />
    participant ZK as zkMe KYB Backend<br />
<br />
    U-&gt;&gt;FE: 点击「开始企业验证」<br />
    FE-&gt;&gt;SDK: verifyKybWithZkMeServices(appId, userAccount, options)<br />
    SDK-&gt;&gt;ZK: 查询该 userAccount 的 KYB 状态<br />
    ZK--&gt;&gt;SDK: 返回 status<br />
    SDK--&gt;&gt;FE: 返回 status<br />
<br />
    alt status == "Verification Passed"<br />
        FE--&gt;&gt;U: 显示「KYB 已通过」，进入业务下一步<br />
    else status != "Verification Passed"<br />
<br />
<br />
        FE-&gt;&gt;SDK: new ZkMeKybWidget({accessToken, appId, programNo, userAccount, dappName})<br />
        FE-&gt;&gt;SDK: 绑定事件 on('kybFinished') 和 on('close')<br />
        FE-&gt;&gt;SDK: 调用 widget.launch() 调起 Widget<br />
<br />
FE-&gt;&gt;BE: 登录后请求 accessToken(appId)<br />
BE-&gt;&gt;ZK: getAccessToken(apiKey, appId)<br />
ZK--&gt;&gt;BE: 返回 accessToken<br />
BE--&gt;&gt;FE: 返回 accessToken<br />
<br />
        U-&gt;&gt;SDK: 在 Widget 中填写并提交企业资料<br />
        SDK-&gt;&gt;ZK: 将资料发送到 zkMe KYB Services 并发起/更新 KYB 流程<br />
        ZK--&gt;&gt;SDK: 返回 KYB 最新状态<br />
        SDK--&gt;&gt;FE: 触发 kybFinished({status, associatedAccount, zkmeAccount}) <br />
        FE-&gt;&gt;FE: 回调 handleFinished(results)<br />
        FE--&gt;&gt;U: 根据 status 显示结果或进入下一步<br />
    end<br />
<br />
    U-&gt;&gt;SDK: 关闭 Widget<br />
    SDK--&gt;&gt;FE: 触发 close 回调</td>
</tr>
</tbody>
</table>

3.2.1.2 **绑定关系**

appId, ProgramNo, userAccount, zkMeAccount 四者绑定关系

<table style="width:100%;">
<colgroup>
<col style="width: 12%" />
<col style="width: 25%" />
<col style="width: 61%" />
</colgroup>
<tbody>
<tr class="odd">
<td>对象</td>
<td>简要含义</td>
<td>主要关系约束</td>
</tr>
<tr class="even">
<td><strong>appId</strong></td>
<td>商户在 zkMe 侧的一套接入配置（通常对应一个 DApp / 应用）。</td>
<td><p><strong>appId : ProgramNo = 1 : N</strong>，一个 appId 下可以创建多条 KYB 方案 ProgramNo。</p>
<p>不直接与 userAccount / zkMeAccount 绑定，都是通过 ProgramNo 间接关联。</p></td>
</tr>
<tr class="odd">
<td><strong>ProgramNo</strong></td>
<td>在同一 appId 下，用于区分不同业务场景 / 风控等级的一套 KYB 配置方案编号。</td>
<td><p><strong>appId : ProgramNo = 1 : N</strong>。</p>
<p><strong>ProgramNo : userAccount = 1 : N</strong>，一个方案下可以有很多商户侧企业账号。</p>
<p>在「单个 ProgramNo 内」，<strong>userAccount ↔︎ zkMeAccount 为 1 : 1</strong>。</p>
<p>从整体上看，<strong>ProgramNo 与 zkMeAccount 是 N : M</strong>：一个 ProgramNo 下可以有多个 zkMeAccount，同一个 zkMeAccount 也可以出现在多个 ProgramNo 中（每个 ProgramNo 里绑定各自的 userAccount）。</p></td>
</tr>
<tr class="even">
<td><strong>externalID</strong></td>
<td>商户侧对「某个企业用户」的唯一账号标识（如企业 ID、tenantId 等），只在商户系统内部有意义。</td>
<td><p>隶属于某个 ProgramNo：<strong>ProgramNo : userAccount = 1 : N</strong>。</p>
<p>在「同一个 ProgramNo 内」，<strong>一个 externalID 只能绑定一个 zkMeAccount，且该 zkMeAccount 也只对应这个 userAccount</strong>（1 : 1）。</p></td>
</tr>
<tr class="odd">
<td><strong>zkMeAccount</strong></td>
<td>企业用户在 zkMe 体系中的账号（例如以某邮箱注册的 zkMe 登录账号）。</td>
<td><p>在「单个 ProgramNo 内」与 userAccount 为 <strong>1 : 1</strong> 绑定。</p>
<p><strong>跨 ProgramNo 可复用</strong>：同一个 zkMeAccount 可以被加入同一 appId 下的多个 ProgramNo，在每个 ProgramNo 中分别绑定一个 userAccount。</p></td>
</tr>
</tbody>
</table>

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td>classDiagram<br />
    class AppId {<br />
      appId<br />
    }<br />
    class ProgramNo {<br />
      programNo<br />
    }<br />
    class ExternalID {<br />
      externalID<br />
    }<br />
    class ZkMeAccount {<br />
      zkMeAccount<br />
    }<br />
<br />
    %% 一个 appId 下有多个 ProgramNo<br />
    AppId "1" --&gt; "*" ProgramNo : has<br />
<br />
    %% 一个 ProgramNo 下有多个 externalID<br />
    ProgramNo "1" --&gt; "*" ExternalID : manages<br />
<br />
    %% 在同一个 ProgramNo 内，externalID 与 zkMeAccount 一一绑定<br />
    ExternalID "1" -- "1" ZkMeAccount : bind_in_program<br />
<br />
    %% 同一个 zkMeAccount 可以存在于多个 ProgramNo<br />
    ProgramNo "*" -- "*" ZkMeAccount : appears_in</td>
</tr>
</tbody>
</table>

3.2.1.3 **绑定流程**

<img src="kyb_sdk_files/media/image53.jpeg" style="width:5.75in;height:1.71875in" />

<img src="kyb_sdk_files/media/image54.png" style="width:5.75in;height:3.22917in" />

流程目的：

将 **externalID（商户侧企业 ID）** 与 **zkMe Account** 建立 **一对一绑定**。

确保后续访问同一 KYB 申请时，必须使用 **同一个 zkMe Account** 登录，避免数据错乱。

流程概览：

用户在商户页面点击入口，前端 **调用 SDK**。

用户在 Widget 中点击 **Login 按钮**，完成邮箱登录。

SDK 获取 **Access Token**，拿到当前登录的 zkMe Account。

SDK 调用后端，**检查 externalID↔ zkMe Account 绑定关系**：

若 **无绑定记录**：视为首次进入，允许继续填写。

若 **已绑定且账号一致**：允许继续填写。

若 **已绑定但账号不一致**：拦截并提示错误。

用户进入 KYB 表单 **Step 1**。

用户 **第一次保存** 表单时，如当前仍无绑定记录，则在此时写入externalID ↔ zkMe Account 绑定关系。

**绑定错误时的处理**

触发条件，下面若两个错误同时出现，优先判断不同zkMe账号情况：

该 externalID_A已绑定 zkMeAccount_A，当前登录为 zkMeAccount_B（不同zkMe账号）。

弹出错误文案

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>This KYB application is already linked to another zkMe account:</p>
<p>{boundZkMeAccount}.</p>
<p>You are currently logged in with a different zkMe account.</p>
<p>Please log out and login with this zkMe account to continue.</p></td>
</tr>
</tbody>
</table>

该 zkMeAccount_A已绑定 externalID_A，当前登录为externalID_B（不同外部账号）。

弹出错误文案

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>This zkMe account is already linked to another KYB user account:</p>
<p>{boundexternalID}.</p>
<p>You are currently trying to start KYB with a different user account.</p>
<p>Please login from the linked user account or use another zkMe account to continue.</p></td>
</tr>
</tbody>
</table>

3.2.2 **ZkMeKybWidget 类**

3.2.2.1 **初始化 ZkMeKybWidget()**

在调用SDK时，商户需要传输一些初始化参数，以便zkMe KYB端定位其商户与方案号。

所需参数：

|                 |          |        |                                                                                                                                                             |
|-----------------|----------|--------|-------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 参数            | 是否必填 | 类型   | 解释                                                                                                                                                        |
| accessToken     | 是       | String | 用于校验商户是否有权限调用 KYB SDK。该 token 需由项目后端通过 getAccessToken 接口获取，并在有效期内透传给前端，具体调用方式见**3.3.1获取AccessToken**说明。 |
| mchNo （appID） | 是       | String | 商户号，用于唯一标识当前接入的商户。                                                                                                                        |
| programNo       | 是       | String | KYB 方案编号，用于指定当前调用使用的是哪一个 KYB 配置方案。                                                                                                 |
| externalID      | 是       | String | 商户侧为当前用户生成的**唯一账号标识**，用于在商户账户体系与 zkMe 账户之间建立映射关系。                                                                    |
| dappName        | 是       | String | 在 Widget 中展示的 dApp 名称，用于向用户说明当前正在进行验证的应用。                                                                                        |

3.2.2.2 **launch()**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td>TypeScript<br />
launch(): void</td>
</tr>
</tbody>
</table>

方法说明：调用此方法即调起KYB Widget；

入参：为空

返回：为空

使用示例

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td>TypeScript<br />
// This is the code to launch our widget on your page<br />
button.addEventListener('click', () =&gt; {<br />
zkMeKybWidget .launch()<br />
})</td>
</tr>
</tbody>
</table>

3.2.2.3 **On()**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td>TypeScript<br />
on(event: 'kybFinished', callback: KybFinishedHook): void;<br />
on(event: 'close', callback: () =&gt; void): void;</td>
</tr>
</tbody>
</table>

方法说明：此方法为监听方法，可监听SDK事件；

入参：(string \[监听事件名\], callback_function(results))

<table>
<colgroup>
<col style="width: 17%" />
<col style="width: 22%" />
<col style="width: 60%" />
</colgroup>
<tbody>
<tr class="odd">
<td>事件名</td>
<td>回调函数参数</td>
<td>说明</td>
</tr>
<tr class="even">
<td>kybFinished</td>
<td>Results: {status, associatedAccount, zkmeAccount}</td>
<td><p>此事件表示kyb完成状态；</p>
<p>调起此事件时间点：Widget在完成页面时，点击Back to DappName 按钮，调起此事件；且点击后关闭Widget</p>
<p>在回调函数当中，会传入参数Results，Results参数中有：</p>
<p>status：返回当前用户的返回状态；</p>
<p>Verification Started</p>
<p>Info Submitted</p>
<p>Under Review</p>
<p>Resubmission Required</p>
<p>Verification Passed</p>
<p>Verification Failed</p>
<p>associatedAccount：返回用户在初始化当中，传入的userAccount值</p>
<p>zkmeAccount：返回所绑定的zkMe的账号邮箱；若暂时没有绑定则返回为空</p></td>
</tr>
<tr class="odd">
<td>close</td>
<td>void</td>
<td>事件名称：表示关闭此Widget页面；</td>
</tr>
</tbody>
</table>

返回值：void

使用示例：

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td>JavaScript<br />
function handleFinished(results) {<br />
const { status, externalID, zkmeID } = results<br />
<br />
if (<br />
status == "Verification Passed" &amp;&amp;<br />
externalID === externalID<br />
//检测状态是否是Verification Passed，（此处也再次验证了userAccount）如果是Passed则进入下一步骤<br />
) {<br />
// -------------------------TODO-------------------------<br />
// 说明KYB已经通过完成，可进入下一步骤<br />
// ------------------------------------------------------<br />
}<br />
}<br />
<br />
zkMeKybWidget.on('kybFinished', handleFinished)</td>
</tr>
</tbody>
</table>

3.2.2.4 **hide()**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td>TypeScript<br />
hide(): void</td>
</tr>
</tbody>
</table>

方法说明：隐藏zkMe Widget

3.2.2.5 **destroy()**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td>TypeScript<br />
destroy(): void</td>
</tr>
</tbody>
</table>

方法说明：从窗口中移除 zkMe 小部件注册的消息事件监听器，并销毁 DOM 节点。

3.2.3 **verifyKybWithZkMeServices() 协助函数**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td>TypeScript<br />
verifyKybWithZkMeServices(appId, userAccount, options): status</td>
</tr>
</tbody>
</table>

函数说明：此函数是检查这个企业用户的KYB状态，以便在调起SDK之前判断其状态。

入参：

<table>
<colgroup>
<col style="width: 17%" />
<col style="width: 9%" />
<col style="width: 73%" />
</colgroup>
<tbody>
<tr class="odd">
<td>参数</td>
<td>类型</td>
<td>说明</td>
</tr>
<tr class="even">
<td>appId</td>
<td>string</td>
<td>该参数与 mchNo 含义相同。</td>
</tr>
<tr class="odd">
<td>AccessToken</td>
<td>string</td>
<td>传入鉴权使用的AccessToken</td>
</tr>
<tr class="even">
<td>externalID</td>
<td>string</td>
<td>externalID 信息（如钱包地址、邮箱、手机号或其他唯一标识）必须与 ZkMeKybWidget中初始化的externalID 返回的账号格式保持一致。</td>
</tr>
<tr class="odd">
<td>options.programNo</td>
<td>string<br />
（可选）</td>
<td>如果你同时启用了多个 Program，请特别留意这个配置：该参数可以在 Dashboard 中找到，并请确保对应的 Program 已启用。若代码中未传入此参数，SDK 将默认使用 Dashboard 中第一个被启用的 Program 的编号。</td>
</tr>
</tbody>
</table>

返回值：

<table>
<colgroup>
<col style="width: 17%" />
<col style="width: 9%" />
<col style="width: 73%" />
</colgroup>
<tbody>
<tr class="odd">
<td>参数</td>
<td>类型</td>
<td>说明</td>
</tr>
<tr class="even">
<td>status</td>
<td>string</td>
<td><p>该账户的KYB状态：</p>
<p>Verification Started</p>
<p>Info Submitted</p>
<p>Under Review</p>
<p>Resubmission Required</p>
<p>Verification Passed</p>
<p>Verification Failed</p></td>
</tr>
</tbody>
</table>

3.2.4 **开放接口（OpenAPI）**

3.2.4.1 **获取AccessToken**

说明：商户使用 API Key获取AccessToken，用于SDK处的入参来鉴权。

入参：

|        |          |        |            |
|--------|----------|--------|------------|
| 参数   | 是否必填 | 类型   | 解释       |
| apiKey | 是       | string | 传入ApiKey |
| appId  | 是       | string | 传入商户号 |

返回值：

<table>
<colgroup>
<col style="width: 19%" />
<col style="width: 43%" />
<col style="width: 36%" />
</colgroup>
<tbody>
<tr class="odd">
<td>返回状态</td>
<td>返回值</td>
<td>说明</td>
</tr>
<tr class="even">
<td>success</td>
<td><table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td>JSON<br />
{<br />
"code": 80000000,<br />
"data": {<br />
"accessToken": "8641259808779c53de65c3698e42b402b112cfe3856202189c37eae9f0b23babbcc1429ea9adcb52283dca4dab024a640651f855d8c78c7bde308f721a6e0cb80d51dab7c775ebfe0ae74eb9ab02f503094a9b2a2e2aeabf70e03a0cac9773a93dba743ca0dc3fa4af77375351bc48f76515d72dbee3a8bd5c034e6ffb94bd97"<br />
},<br />
"msg": "success",<br />
"timestamp": 1691732474552<br />
}</td>
</tr>
</tbody>
</table></td>
<td><p>成功返回accessToken</p>
<p>accessToken说明：</p>
<p>调一次接口产生的accessToken只能一次有效。使用过后此accessToken失效，商户需要再次调用此接口获取新的accessToken。</p>
<p>Token有效期：半小时。</p></td>
</tr>
<tr class="odd">
<td>Exception<br />
(AppId与API_KEY 不匹配)</td>
<td>返回信息：AppID and API Key do not match. Access token generation failed</td>
<td>错误事项：AppID与API Key不匹配</td>
</tr>
<tr class="even">
<td>Exception<br />
(Parameter Error)</td>
<td>返回信息：parameter error</td>
<td>错误事项：参数错误</td>
</tr>
<tr class="odd">
<td>Exception<br />
(System Error)</td>
<td>返回信息：system error</td>
<td>错误事项：系统错误</td>
</tr>
</tbody>
</table>

3.2.4.2 **获取企业状态接口**

说明：商户使用 API Key获取企业做KYB处于的状态，用于来判断是否通过验证。

入参：

|             |          |        |                                                                                                          |
|-------------|----------|--------|----------------------------------------------------------------------------------------------------------|
| 参数        | 是否必填 | 类型   | 解释                                                                                                     |
| mchNo       | 是       | string | 传入商户号                                                                                               |
| accessToken | 是       | string | 传入accessToken                                                                                          |
| programNo   | 是       | string | 传入方案号                                                                                               |
| externalID  | 是       | string | 传入项目方外部ID商户侧为当前用户生成的**唯一账号标识**，用于在商户账户体系与 zkMe 账户之间建立映射关系。 |

返回值：

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td>JSON<br />
{<br />
"code": ...,<br />
"msg": "...",<br />
"data": {<br />
"statusCode": ...,<br />
"statusDesc": "..."<br />
},<br />
"timestamp": ...<br />
}</td>
</tr>
</tbody>
</table>

|           |        |                                               |
|-----------|--------|-----------------------------------------------|
| 名称      | 类型   | 描述                                          |
| code      | number | 响应码。80000000 表示成功。                   |
| msg       | string | 响应消息。                                    |
| data      | object | verifierValues 对象列表（见 **data 对象**）。 |
| timestamp | number | 响应时间戳（毫秒）。                          |

**data 对象（data Object）**

|            |        |                                                                                                                                                                                                                                                                        |
|------------|--------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 名称       | 类型   | 描述                                                                                                                                                                                                                                                                   |
| statusCode | number | 表示 KYB 流程的当前验证状态。状态码定义如下：• 1 - 验证开始（Verification Started）• 2 - 信息已提交（Info Submitted）• 3 - 审核中（Under Review）• 4 - 需要重新提交（Resubmission Required）• 5 - 验证通过（Verification Passed）• 6 - 验证失败（Verification Failed） |
| statusDesc | string | 当前验证阶段的可读描述，由 statusCode 派生。                                                                                                                                                                                                                           |

3.3 **Backend**

3.3.1 **登陆系统**

此KYB Dashboard系统与先前zkMe KYC Dashboard登录系统相同，需要经历以下步骤进行注册

注册：

填写四个字段：

姓名（Name）

公司名（Company）

网址（Website）

邮箱（Email）

填写完毕后，向该邮箱发送邮件，确认邮箱为本人邮箱。邮件中带有链接，点击后跳转到下一网页

在该网页当中设置**密码**（需输入两次）

注册成功，自动跳转到登录系统当中，同时向Lark通知机器人发送注册通知；

> <img src="kyb_sdk_files/media/image55.png" style="width:5.75in;height:2.57292in" />

登录：

输入邮箱与密码，即可登录。

3.3.2 **项目方设置**

说明：因项目方接入到我们的Widget时，我们需要对该商户进行**鉴别权限**，从而需要API Key对商户进行**鉴权**

APIKey组成：

APP ID：商户号的ID （不可更改）；

APIKey：商户鉴权的密钥，可更新，更新后之前的API Key失效；

3.3.3 **KYB方案管理面板**

<img src="kyb_sdk_files/media/image56.png" style="width:5.75in;height:3.22917in" />

**页面说明：** **Know Your Business (KYB)** 管理面板将独立于现有zkMe Dashboard，用于：

新建与维护 **KYB 方案（Program）**；

查看方案配置详情、历史记录；

按企业提交维度查看**企业验证状态**与进度。（二期）

<table>
<colgroup>
<col style="width: 20%" />
<col style="width: 80%" />
</colgroup>
<tbody>
<tr class="odd">
<td><img src="kyb_sdk_files/media/image57.png" style="width:0.97917in;height:4.14583in" /></td>
<td><p><strong>左侧导航栏交互</strong></p>
<p>在原有导航中新增一级入口：<strong>Know Your Business</strong>。</p>
<p>点击后进入 KYB 管理面板，默认选中 <strong>My Programs</strong> 标签页。</p></td>
</tr>
</tbody>
</table>

**Create KYB Program 按钮**

位置：页面顶部主操作区。

行为：打开创建流程，跳转到**3.2.2 【创建KYB方案】**，完成后在 **My Programs** 列表新增一条记录，初始状态为 **Created**。

权限：当商户没有权限时，弹出toast：No access. Contact us to get access to Know Your Business: contact@zk.me

<img src="kyb_sdk_files/media/image58.png" style="width:5.75in;height:0.25in" />

**分段切换按钮（My Programs / Business Status）**

**组件类型**：二段式分段控制。

**默认选中**：My Programs。

**切换行为**：

点击 My Programs → 加载**方案查看页面**；

点击 Business Status → 加载**企业状态页面；**

3.3.3.1 **方案查看页面**

<img src="kyb_sdk_files/media/image59.png" style="width:5.75in;height:2.70833in" />

**方案展示列表**

列表说明：与先前KYC方案列表类似，用于查看方案配置信息

列表字段（参考图示）

|                  |                                                   |                             |                     |
|------------------|---------------------------------------------------|-----------------------------|---------------------|
| 字段             | 含义/显示                                         | 数据类型与格式              | 示例                |
| Program Name     | 方案名称                                          | 文本（≤100）                | TestTestTest        |
| Program No       | 方案唯一编号                                      | 文本（只读）                | 20250909            |
| Status           | 方案状态（Created / Apply / Pending / Expired …） | 枚举                        | Created             |
| Audited Business | 已完成审核的企业数                                | 整数                        | 13,856              |
| Created Time     | 创建时间                                          | 时间（YYYY-MM-DD HH:mm:ss） | 2025-05-25 17:00:08 |
| Last Update Time | 最近更新时间                                      | 时间（YYYY-MM-DD HH:mm:ss） | 2025-05-25 17:00:08 |
| Operation        | 行操作                                            | 动作                        | View / Edit         |

**排序规则：**

仅 **Audited Business / Created Time / Last Update Time** 三列支持排序。

点击对应**表头**：第一次→**升序**，再次点击→**降序**，反复切换。

**默认排序**：按 **Last Update Time** **降序**。

切换到其他列进行排序时，按该列**升序**作为首次排序方向。

表头显示方向指示（↑/↓）。

**交互**：

每行都可点击，点击后打开右侧详情抽屉；展示详情信息页面。

右上角搜索框可按关键词进行搜索

**Pin current apply**：勾选后将“当前正在使用方案”置顶显示。

<img src="kyb_sdk_files/media/image60.png" style="width:5.3125in;height:7.91667in" />

**展示详情信息页面说明**

结构分区（静态只读，来源于方案配置）若在dashboard中有配置则展示，若没配置则相应的数据不展示；

**Company basic information**

Required / Optional 字段清单（只读列出）。

**Business Ultimate Beneficial Owner (UBO) Settings**

Company Ownership Structure

**UBO threshold**

**Senior Managing Official (SMO)**

**KYC Settings for UBOs**

KYC for UBOs、AML/CFT Screening、Address Verification (Proof of Address)

**Business Document Requirements**

Required / Optional 文件清单

**Records**：展示方案状态时间线（Created / Pending / Applied ）。

抽屉底部按钮：

**Duplicate**（基于该方案快速创建新方案，进入创建向导并预填）

**Cancel program**（仅在允许取消的状态显示，需二次确认）

3.3.3.2 **企业状态页面 （二期）**

<img src="kyb_sdk_files/media/image61.png" style="width:5.75in;height:3.22917in" />

**页面说明**：与先前KYC当中User List列表类似，用于查看企业填写信息状态；

跳转说明：点击 **Business Status** 按钮，跳转到此页面；

列表字段（参考图示）

<table style="width:100%;">
<colgroup>
<col style="width: 23%" />
<col style="width: 19%" />
<col style="width: 32%" />
<col style="width: 24%" />
</colgroup>
<tbody>
<tr class="odd">
<td>字段</td>
<td>含义/显示</td>
<td>数据类型与格式</td>
<td>示例</td>
</tr>
<tr class="even">
<td>Verify time</td>
<td>最近状态时间</td>
<td>时间（YYYY-MM-DD HH:mm:ss）</td>
<td>2022-11-03 17:00:08</td>
</tr>
<tr class="odd">
<td>zkMe Business account</td>
<td>企业提交邮箱</td>
<td>邮箱</td>
<td><a href="mailto:test@zk.me">test@zk.me</a></td>
</tr>
<tr class="even">
<td>Jurisdiction</td>
<td>法域（国家/地区）</td>
<td>ISO 3166-1 国家图标与国家名称</td>
<td>United States</td>
</tr>
<tr class="odd">
<td>Verification Status</td>
<td>当前验证状态</td>
<td><p>枚举，显示其KYB目前的状态</p>
<p>点击下拉菜单可选择展示的状态类型</p></td>
<td>Under Review</td>
</tr>
<tr class="even">
<td>Program name</td>
<td>归属方案</td>
<td>文本</td>
<td>TestTestTest</td>
</tr>
</tbody>
</table>

Verification Status交互

点击Verification Status，选择相应的状态，则筛选出此状态的企业；

> <img src="kyb_sdk_files/media/image62.png" style="width:1.89583in;height:1.96875in" />

搜索工具交互：

左侧选择下拉栏：

功能：选择需要检索的字段；

默认选择 zkMe business account；

右侧搜索栏：

根据左边所选择的检索字段，来进行搜索输入

点击Search开始搜索；

<img src="kyb_sdk_files/media/image63.png" style="width:5.5in;height:1.35417in" />

3.3.4 **创建KYB方案**

<img src="kyb_sdk_files/media/image64.png" style="width:5.75in;height:8.35417in" />

**页面说明**：用于新建并配置 **KYB** 方案的关键规则，包括：企业基础字段采集、受益所有人（**UBO**）阈值与管理人员（**SMO**）设置、UBO 的验证项（KYC/AML/地址）、以及需要收集的企业文件清单。保存后，方案用于前台企业提交与后台审核。

提示词交互：

当鼠标悬浮到 ? 时，展示解释文案。

Save 按钮：点击后，保存该方案设置；

3.3.4.1 **企业基本信息设置**

<img src="kyb_sdk_files/media/image65.png" style="width:5.75in;height:4.69792in" />

**模块说明**：定义Widget端企业基本信息需填写的字段与可见性。

**交互逻辑**：

每个字段一行，右侧为三态单选：Required / Optional / Excluded。

**Required**：在Widget端**必须显示且必填**；未填**禁止提交**，并在字段下方提示错误。

**Optional**：在Widget端**显示但可不采集**；如填写则按规则校验。

**Excluded**：在Widget端**不显示不采集**；提交与 API 均不包含该字段。

**字段与默认状态**

|                                                |          |                                                                                                                                                        |
|------------------------------------------------|----------|--------------------------------------------------------------------------------------------------------------------------------------------------------|
| 字段                                           | 默认态   | 备注                                                                                                                                                   |
| Company Legal Name                             | Required | 默认必填，不可更改                                                                                                                                     |
| Public/Trading Name (Doing Business As)        | Optional |                                                                                                                                                        |
| Company Registration Number                    | Required | 默认必填，不可更改                                                                                                                                     |
| Date of Incorporation                          | Required | 默认必填，不可更改                                                                                                                                     |
| Jurisdiction of Incorporation (Country/Region) | Required | 默认必填，不可更改                                                                                                                                     |
| Legal Form / Entity Type                       | Required | 默认必填，不可更改                                                                                                                                     |
| Registered Office Address                      | Required | 默认必填，不可更改                                                                                                                                     |
| Contact Phone Number                           | Optional |                                                                                                                                                        |
| Contact Email Address                          | Optional |                                                                                                                                                        |
| Company Website (URL)                          | Optional |                                                                                                                                                        |
| Business Wallet Address                        | Optional | 解释文案：The corporate wallet address is used to mint the KYB SBT on-chain. Authorizing this address confirms KYB completion and binds the SBT to it. |
| Industry Classification                        | Optional |                                                                                                                                                        |
| Business Description                           | Optional |                                                                                                                                                        |

3.3.4.2 **UBO填写信息设置**

<img src="kyb_sdk_files/media/image66.png" style="width:5.75in;height:1.58333in" />

**模块说明**：定义如何收集/判定受益所有人与管理控制。

**交互逻辑**：

**Company Ownership Structure**（开关）：开→企业需录入股权路径（可添加中间实体）与持股比例；不可关闭

**UBO threshold configuration**（阈值选择）：刻度单选 10% / 25%（默认 10%）。

切换阈值时更新widget端 UBO 规则说明。

**Senior Managing Official (SMO)**（开关）：开→要求记录未达阈值但实际控制的管理人员；关→不采集。

3.3.4.3 **KYC设置**

<img src="kyb_sdk_files/media/image67.png" style="width:5.75in;height:2.13542in" />

**模块说明**：定义对被识别的 UBO/SMO 需要执行的验证。

**交互逻辑**：

**Know Your Customer (KYC) for UBOs**：开→发送身份验证；关→不触发。

**AML/CFT Screening**：开→进行制裁、政治公众人物、负面媒体筛查；关→不触发。

**Address Verification (Proof of Address, PoA)**：开→要求提交住址证明；关→不触发。

3.3.4.4 **相关文件上传设置**

<img src="kyb_sdk_files/media/image68.png" style="width:5.75in;height:3.39583in" />

**模块说明**：定义Widget端需上传的公司文件。。

**交互逻辑**：

每个字段一行，右侧为三态单选：Required / Optional / Excluded。

**Required**：在Widget端**必须显示且必填**；未填**禁止提交**，并在字段下方提示错误。

**Optional**：在Widget端**显示但可不采集**；如填写则按规则校验。

**Excluded**：在Widget端**不显示不采集**；提交与 API 均不包含该字段。

**字段与默认状态**

|                                                             |          |                    |
|-------------------------------------------------------------|----------|--------------------|
| 字段                                                        | 默认态   | 备注               |
| Certificate of Incorporation                                | Required | 默认必填，不可更改 |
| Business Registration Certificate                           | Required | 默认必填，不可更改 |
| Articles of Association or Bylaws                           | Required | 默认必填，不可更改 |
| Register of Directors                                       | Required | 默认必填，不可更改 |
| Register of Shareholders                                    | Required | 默认必填，不可更改 |
| Ownership & Control Organization Chart + UBO Declaration    | Required | 默认必填，不可更改 |
| Board Resolution                                            | Optional |                    |
| Proof of Registered Address                                 | Optional |                    |
| Tax Registration / Tax Identification Number (TIN) Evidence | Optional |                    |

4\. **附件**

4.1 **原型图**

原型图链接：

Widget：https://bitpotential.modao.cc/proto/g9oE9wjOt23zeheDzsWeFg/sharing?view_mode=read_only&screen=rbpUvugGZ9umJEApt \#KYB-分享

Dashboard：https://bitpotential.modao.cc/proto/g9oE9wjOt23zeheDzsWeFg/sharing?view_mode=read_only&screen=rbpUwHSWdtfRup5Sr \#KYB-分享

4.2 **设计稿**

设计稿链接：

Widget：https://www.figma.com/design/tFLlwmO2mZmKlj8wPfA3jU/zkMe-Widget?node-id=11074-29&p=f&t=eICiBqki5kIb2jWJ-0
