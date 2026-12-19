// Simplified Chinese text of the help and legal pages (same keys as en.mjs).
export default ({ GITHUB, UPSTREAM, OPERATOR, EMAIL }) => {
  const REPORT = `发送邮件至 <a href="mailto:${EMAIL}?subject=Copyright%20report%3A%20Offgrid">${EMAIL}</a>，主题为“Copyright report: Offgrid”`;
  return {
  ui: {
    nav: [['help', '帮助'], ['privacy', '隐私'], ['terms', '条款'], ['copyright', '版权']],
    navLabel: '帮助与法律信息',
    basedOn: `基于 <a href="${UPSTREAM}">Nomad Pocket</a>，© 2026 Fran Linde Blázquez 及贡献者`,
    notice: '本页面为译文，如与英文版本有任何出入，以英文版本为准。',
  },
  help: {
    title: '帮助',
    description: 'Offgrid 帮助：购买 App、退款、报告问题以及联系我们。',
    h1: '这款 App 如何运作。',
    intro: `关于 Offgrid 的简短而坦诚的回答。这些页面没有涉及的问题：<a href="mailto:${EMAIL}">${EMAIL}</a>。`,
    body: `
  <h2>购买 Offgrid</h2>
  <p>Offgrid 一次性 $3.99（或商店中以你所在货币计的价格），在 App Store 或 Google Play 购买。没有订阅、没有广告，也无需注册账户。在登录同一 Apple ID 或 Google 账户的每台设备上，这款 App 都归你所有：从商店的已购项目列表中重新安装即可。</p>

  <h2>退款</h2>
  <p>付款由商店收取，因此退款也由商店处理；我们从不会看到你的银行卡信息。在 iPhone 和 iPad 上，请通过 <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a> 向 Apple 申请。在 Android 上，请在 Google Play 的订单记录中申请（<a href="https://support.google.com/googleplay/answer/2479637">Google 的退款指南</a>）。</p>

  <h2>下载、存储空间与离线使用</h2>
  <p>首页解答了常见问题：一个国家需要占用多少空间、没有网络时哪些功能可用，以及这款 App 在 Android 上能做什么。请参阅 <a href="{home}#faq">常见问题</a>。</p>

  <h2>官方预警与你的数据</h2>
  <p>官方预警是可选功能。预警开启期间预警服务器会保存哪些信息，以及关闭预警后这些信息如何被删除，请参阅 <a href="{privacy}">隐私政策</a>。</p>

  <h2>出了问题</h2>
  <p>请在 <a href="${GITHUB}/issues">GitHub</a> 上提交 issue，或发送邮件至 <a href="mailto:${EMAIL}">${EMAIL}</a>。请告诉我们你的设备、它的 iOS 或 Android 版本、App 版本（在 App 的设置中）以及出问题之前你做了什么；附上截图会很有帮助。</p>`,
  },

  terms: {
    title: '条款',
    description: 'Offgrid App 及其网站的条款和条件。',
    h1: '条款和条件。',
    updated: '自2026年12月19日起生效',
    intro: '本条款适用于 Offgrid App 和本网站。',
    body: `
  <h2>接受条款</h2>
  <p>使用 Offgrid App 或本网站，即表示你同意本条款。如果你不同意，请勿使用它们。我们可能会不时更新本条款；上方的生效日期始终对应当前版本。</p>

  <h2>我们提供的内容</h2>
  <p>Offgrid 是一款适用于 iPhone、iPad 和 Android 的 App，可在你联网时下载地图、指南、参考资料档案和一个本地 AI 模型，让你在没有网络时也能使用。它一次性收费 $3.99，通过 App Store 或 Google Play 购买；购买及任何退款均受该商店的条款约束。本网站是这款 App 的公开网站，提供有关这款 App 及其政策的信息。</p>

  <h2>不是紧急服务</h2>
  <div class="card"><p>Offgrid 在没有网络时能派上用场，但它不能替代紧急服务、医生，或当局发送到你手机上的预警。遇到紧急情况，如有可能，请拨打当地的紧急电话。</p></div>
  <ul>
    <li>AI 助手在你的手机上运行，可能会出错。</li>
    <li>医疗和急救信息属于一般性指导，并非专业建议。</li>
    <li>地图、路线和兴趣点来自开放数据，可能不完整或已过时。</li>
    <li>Offgrid 不发布预警。官方预警转发自公共服务机构，可能延迟送达，也可能根本无法送达。</li>
  </ul>

  <h2>开源</h2>
  <p>本 App 的源代码是依据 <a href="https://www.gnu.org/licenses/gpl-3.0.html">GNU General Public License 第 3 版或任何更新版本</a> 发布的自由软件，公开于 <a href="${GITHUB}">github.com/DevMoodie/offgrid</a>。它基于 Fran Linde Blázquez 及贡献者的 <a href="${UPSTREAM}">Nomad Pocket</a>。本条款中的任何内容均不限制你依据该许可证享有的权利。该许可证适用于代码，不适用于 Offgrid 的名称、标志和文字商标。</p>

  <h2>来自他人的内容</h2>
  <p>App 下载的内容（Wikipedia 及其他 Kiwix 档案、OpenStreetMap 地图和路线数据、官方预警和登记信息）归其作者所有，并依据其各自的许可证提供，例如 CC BY-SA 和 ODbL。App 的“致谢”页面列出了这些内容。我们不控制这些来源，也不对其内容负责。</p>

  <h2>可接受的使用</h2>
  <ul>
    <li>不得试图干扰、超载或滥用本网站或预警服务器。</li>
    <li>不得向预警服务器提交自动化或虚假的注册。</li>
    <li>不得冒充 Offgrid，或利用其名称诽谤、骚扰或威胁任何个人或群体。</li>
  </ul>

  <h2>知识产权</h2>
  <p>Offgrid 的名称、标志和文字商标归 ${OPERATOR} 所有。你可以用名称提及这款 App 并链接到它。若要将该名称或标志用于其他 App，或以暗示我们为某事物背书的方式使用，须获得书面许可。</p>

  <h2>免责声明</h2>
  <p>本 App 和本网站按“现状”和“现有”基础提供，不附带任何形式的保证，GPL 亦有相同规定。在法律允许的最大范围内，${OPERATOR} 不对因使用本 App 或本网站而产生的任何间接、附带、特殊、后果性或惩罚性损害承担责任。</p>

  <h2>适用法律</h2>
  <p>本条款受安大略省法律及加拿大联邦法律管辖。争议将由安大略省多伦多的法院解决。</p>

  <h2>联系方式</h2>
  <p>关于本条款的问题：<a href="mailto:${EMAIL}">${EMAIL}</a>。</p>

  <p class="muted">本条款由我们自行撰写。在 App 开始销售之前，将由律师进行审核。</p>`,
  },

  copyright: {
    title: '版权',
    description: '权利人如何报告 Offgrid 中的版权或商标问题。',
    h1: '版权和商标。',
    updated: '最后更新于2026年12月19日',
    intro: `本页面面向权利人及代表其行事的任何人。如需报告问题，请${REPORT}。`,
    body: `
  <h2>Offgrid 是什么</h2>
  <p>Offgrid 是一款适用于 iPhone、iPad 和 Android 的离线 App。它没有账户，用户之间也无法相互上传或分享任何内容：用户在 App 中保存的内容只留在其手机上。它显示的内容来自：</p>
  <ul>
    <li>App 中列出、可从 Kiwix 镜像下载的档案：Wikipedia、Wikivoyage、指南、书籍和课程；</li>
    <li>基于 OpenStreetMap 构建的地图和路线包，由我们发布在 <a href="${GITHUB}">GitHub</a> 上；</li>
    <li>来自公共服务机构的官方预警和医疗机构登记信息；</li>
    <li>应急指南以及我们自己撰写的文字。</li>
  </ul>

  <h2>需要提供的信息</h2>
  <ul>
    <li>你的姓名、电子邮件地址，以及你所代表的权利人。</li>
    <li>所涉及的作品或商标。如为注册商标，请附上注册号和注册国家。</li>
    <li>你在哪里看到的：页面或商店页面的链接，或 App 中的相应界面，并注明档案名称、设备和 App 版本。附上截图会很有帮助。</li>
    <li>一份声明，表明你善意地相信该使用未获权利人或法律授权、你的报告准确无误，且你有权代表权利人行事。</li>
    <li>你的签名。打字输入的全名即可。</li>
  </ul>

  <h2>我们能做什么</h2>
  <ul>
    <li>修改或删除我们发布的内容：App、其商店页面、本网站、我们的地图和路线包，以及我们撰写的文字。</li>
    <li>停止在 App 的目录中提供某个档案。App 内的变更会随 App Store 或 Google Play 的下一次更新送达用户。</li>
  </ul>

  <h2>我们不能做什么</h2>
  <ul>
    <li>从 Kiwix、Wikipedia 或 OpenStreetMap 中删除文件。它们不由我们运营；它们自己的举报流程可以对此进行处理。</li>
    <li>删除某人已下载到手机上的副本。</li>
  </ul>

  <h2>发送至何处</h2>
  <p>请${REPORT}。其他任何事项，也请写信至同一地址。</p>`,
  },
  };
};
