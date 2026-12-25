# WhiteCity Link

WhiteCity Link 的官方产品说明页（非交易静态页面）。

页面地址：https://tongganstudio.com/

本仓库包含官网静态资源、双通道内测包与发布配置。官网：

- 不收费、不接支付、不提供价格、订单、邮箱或登录表单；
- 在 [/link/download/](https://tongganstudio.com/link/download/) 提供未签名的 20.23 RC2 双通道内测版，含 GitHub 免费通道和受邀官方云通道，SHA-256 校验和测试清单均在浏览器本地运行；
- 官网静态页不加载第三方脚本。受邀注册、登录和绑定由 link.tongganstudio.com 单独提供。

[产品说明](https://tongganstudio.com/link/) 列出开放范围。主下载由 download.tongganstudio.com 提供，备用下载保留在 GitHub Pages。多线路下载由用户主动启用，使用最多四个并发请求，每段 2 MiB。发布新版时请更新链接、校验脚本、多线路脚本中的版本数据及分段 SHA-256。若页面和脚本不匹配，多线路入口会隐藏，普通下载仍可用。发布时先放置新的版本化备用包，再用相同文件名、长度、SHA-256 更新独立下载服务。核实主备文件与分段恢复结果后才切换页面按钮和 SHA256SUMS.txt。问题反馈请使用本仓库的 Issues，但不要在公开 Issue 中发送密钥、私人路径、订单邮箱或文件内容。

WhiteCity Link 与 GitHub, Inc.、OpenAI、Microsoft 没有隶属、代理、赞助或背书关系。第三方组件与商标说明见线上页面 `legal/third-party.html`。
