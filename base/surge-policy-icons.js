const iconBaseUrl = "https://raw.githubusercontent.com/lige47/lige_icon/main/icon";
const iconPaths = new Map([
  ["Proxies", "05icon/Proxy.png"],
  ["Manual", "05icon/wangluo.png"],
  ["AI", "04ProxySoft/chatGPT-green.png"],
  ["Apple Intelligence", "03CNSoft/AppleIntelligence.png"],
  ["Telegram", "04ProxySoft/telegram(1).png"],
  ["Bilibili", "03CNSoft/bilibili.png"],
  ["Other Media", "05icon/play.png"],
  ["Apple", "03CNSoft/apple(1).png"],
  ["APNs", "03CNSoft/apple(1).png"],
  ["Google FCM", "04ProxySoft/google(1).png"],
  ["Microsoft", "03CNSoft/microsoft.png"],
  ["Steam", "03CNSoft/steam(2).png"],
  ["Netease", "03CNSoft/wyy.png"],
  ["WeType", "03CNSoft/wechat(1).png"],
  ["WeChat", "03CNSoft/wechat(1).png"],
  ["US Banks", "04ProxySoft/CapitalOne.png"],
  ["AD Block", "05icon/ad(4).png"],
  ["In-App AD", "05icon/ad(6).png"],
  ["Direct", "05icon/zhuanyi(2).png"],
  ["Final", "05icon/doudi(1).png"],
  ["🇭🇰 HK", "01Country/Hongkong(3).png"],
  ["🇯🇵 JP", "01Country/Japan(2).png"],
  ["🇺🇲 US", "01Country/US(2).png"],
  ["🇨🇳 TW", "01Country/taiwan(4).png"],
  ["🇸🇬 SG", "01Country/singapore.png"],
  ["🇰🇷 KR", "01Country/Korea(2).png"],
  ["🇺🇸 LYi", "01Country/US(2).png"],
  ["🇺🇸 LYi 家宽", "01Country/US(2).png"],
]);

const existingIcon = /,\s*icon-url\s*=\s*(?:"(?:\\.|[^"\\])*"|[^,]*)/i;
let inProxyGroup = false;

$content = ($content ?? $files[0]).replace(/^[^\r\n]+/gm, (line) => {
  const entry = line.trim();
  if (entry.startsWith("[")) {
    inProxyGroup = entry === "[Proxy Group]";
    return line;
  }

  const equals = entry.indexOf("=");
  if (!inProxyGroup || equals < 0) return line;

  const iconPath = iconPaths.get(entry.slice(0, equals).trim());
  if (!iconPath) return line;

  const option = `, icon-url=${iconBaseUrl}/${iconPath}`;
  return existingIcon.test(line)
    ? line.replace(existingIcon, option)
    : line.trimEnd() + option;
});
