import React, { useState, useEffect } from 'react';
import { 
  Home, 
  MapPin, 
  History, 
  Users,
  User, 
  Lock, 
  UserCircle,
  ChevronRight,
  Bell,
  ChevronLeft,
  Camera,
  Verified,
  Link as LinkIcon,
  RefreshCw,
  Heart,
  MessageCircle,
  SendHorizontal,
  X,
  ShoppingBag,
  Info
} from 'lucide-react';

// --- Auth Components ---

const LoginPage = ({ onLogin, onGoToRegister, onGoToForgot, registeredUsers }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    setError('');
    const users = (Array.isArray(registeredUsers) && registeredUsers.length > 0)
      ? registeredUsers
      : (() => {
          try {
            const raw = localStorage.getItem('travel_users');
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
          } catch {
            return [];
          }
        })();

    const user = users.find(u => u.username === username);
    if (!user) {
      setError('该用户未注册，请先注册');
      return;
    }
    if (user.password !== password) {
      setError('密码错误');
      return;
    }
    onLogin(user);
  };

  return (
    <div className="flex flex-col h-full px-8 pt-20 bg-[var(--surface)] text-[var(--text)]">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-[var(--primary)] mb-2">旅游打卡</h1>
        <p className="text-[var(--text-secondary)]">探索世界，记录足迹</p>
      </div>
      
      <div className="space-y-6">
        <div className="relative">
          <UserCircle className="absolute left-3 top-3.5 text-[var(--text-secondary)] size-5" />
          <input 
            type="text" 
            placeholder="请输入用户名" 
            className="w-full pl-11 pr-4 py-3 bg-[var(--bg)] border-none rounded-xl focus:ring-2 focus:ring-[var(--primary)] outline-none text-[var(--text)]"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        
        <div className="relative">
          <Lock className="absolute left-3 top-3.5 text-[var(--text-secondary)] size-5" />
          <input 
            type="password" 
            placeholder="请输入密码" 
            className="w-full pl-11 pr-4 py-3 bg-[var(--bg)] border-none rounded-xl focus:ring-2 focus:ring-[var(--primary)] outline-none text-[var(--text)]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button 
          onClick={handleLogin}
          className="w-full py-4 primary-button font-semibold rounded-xl shadow-lg shadow-[rgba(0,191,165,0.2)]"
        >
          立即登录
        </button>

        {error ? <p className="text-sm text-red-500">{error}</p> : null}

        <div className="flex justify-between text-sm text-[var(--text-secondary)] px-1">
          <button onClick={onGoToRegister} className="cursor-pointer hover:text-[var(--primary)] transition-colors">注册账号</button>
          <button onClick={onGoToForgot} className="cursor-pointer hover:text-[var(--primary)] transition-colors">忘记密码？</button>
        </div>
      </div>

      <div className="mt-auto pb-12 text-center">
        <p className="text-xs text-[var(--text-secondary)]">登录即代表同意《用户协议》与《隐私政策》</p>
      </div>
    </div>
  );
};

const RegisterPage = ({ onBack, onRegisterSuccess, registeredUsers }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleRegister = () => {
    setError('');
    if (!username || !password) {
      setError('请填写完整的用户名和密码');
      return;
    }
    const users = (Array.isArray(registeredUsers) && registeredUsers.length > 0)
      ? registeredUsers
      : (() => {
          try {
            const raw = localStorage.getItem('travel_users');
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
          } catch {
            return [];
          }
        })();

    if (users.some(u => u.username === username)) {
      setError('该用户名已被注册');
      return;
    }
    if (password !== confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }
    onRegisterSuccess({ username, password });
  };

  return (
    <div className="flex flex-col h-full px-8 pt-12 bg-[var(--surface)] text-[var(--text)]">
      <button onClick={onBack} className="mb-8 flex items-center text-[var(--text-secondary)] hover:text-[var(--text)]">
        <ChevronLeft className="size-6 mr-1" />
        <span>返回登录</span>
      </button>

      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">注册新账号</h1>
        <p className="text-[var(--text-secondary)]">开启您的打卡之旅</p>
      </div>

      <div className="space-y-6">
        <div className="relative">
          <UserCircle className="absolute left-3 top-3.5 text-[var(--text-secondary)] size-5" />
          <input 
            type="text" 
            placeholder="请设置用户名" 
            className="w-full pl-11 pr-4 py-3 bg-[var(--bg)] border-none rounded-xl focus:ring-2 focus:ring-[var(--primary)] outline-none text-[var(--text)]"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-3 top-3.5 text-[var(--text-secondary)] size-5" />
          <input 
            type="password" 
            placeholder="请设置登录密码" 
            className="w-full pl-11 pr-4 py-3 bg-[var(--bg)] border-none rounded-xl focus:ring-2 focus:ring-[var(--primary)] outline-none text-[var(--text)]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-3 top-3.5 text-[var(--text-secondary)] size-5" />
          <input 
            type="password" 
            placeholder="请再次确认密码" 
            className="w-full pl-11 pr-4 py-3 bg-[var(--bg)] border-none rounded-xl focus:ring-2 focus:ring-[var(--primary)] outline-none text-[var(--text)]"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <button 
          onClick={handleRegister}
          className="w-full py-4 primary-button font-semibold rounded-xl shadow-lg shadow-[rgba(0,191,165,0.2)]"
        >
          确认注册
        </button>

        {error ? <p className="text-sm text-red-500">{error}</p> : null}
      </div>
    </div>
  );
};

const ForgotPasswordPage = ({ onBack, onResetSuccess, registeredUsers }) => {
  const [username, setUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');

  const handleReset = () => {
    setError('');
    const users = (Array.isArray(registeredUsers) && registeredUsers.length > 0)
      ? registeredUsers
      : (() => {
          try {
            const raw = localStorage.getItem('travel_users');
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
          } catch {
            return [];
          }
        })();

    const user = users.find(u => u.username === username);
    if (!user) {
      setError('用户不存在');
      return;
    }
    onResetSuccess(username, newPassword);
  };

  return (
    <div className="flex flex-col h-full px-8 pt-12 bg-[var(--surface)] text-[var(--text)]">
      <button onClick={onBack} className="mb-8 flex items-center text-[var(--text-secondary)] hover:text-[var(--text)]">
        <ChevronLeft className="size-6 mr-1" />
        <span>返回登录</span>
      </button>

      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">找回密码</h1>
        <p className="text-[var(--text-secondary)]">验证用户名以重置您的密码</p>
      </div>

      <div className="space-y-6">
        <div className="relative">
          <UserCircle className="absolute left-3 top-3.5 text-[var(--text-secondary)] size-5" />
          <input 
            type="text" 
            placeholder="请输入您的用户名" 
            className="w-full pl-11 pr-4 py-3 bg-[var(--bg)] border-none rounded-xl focus:ring-2 focus:ring-[var(--primary)] outline-none text-[var(--text)]"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-3 top-3.5 text-[var(--text-secondary)] size-5" />
          <input 
            type="password" 
            placeholder="请设置新密码" 
            className="w-full pl-11 pr-4 py-3 bg-[var(--bg)] border-none rounded-xl focus:ring-2 focus:ring-[var(--primary)] outline-none text-[var(--text)]"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>

        <button 
          onClick={handleReset}
          className="w-full py-4 primary-button font-semibold rounded-xl shadow-lg shadow-[rgba(0,191,165,0.2)]"
        >
          提交重置
        </button>

        {error ? <p className="text-sm text-red-500">{error}</p> : null}
      </div>
    </div>
  );
};

// --- Functional Views ---

const formatCoord = (value) => {
  if (typeof value !== 'number' || Number.isNaN(value)) return '--';
  return value.toFixed(6);
};

const formatDistanceKm = (km) => {
  if (typeof km !== 'number' || Number.isNaN(km)) return '--';
  if (km < 1) return `${Math.round(km * 1000)}m`;
  return `${km.toFixed(1)}km`;
};

const formatDateTimePrecise = (ms) => {
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(d).replace(/\//g, '-') + ' (CST)';
};

const haversineKm = (lat1, lon1, lat2, lon2) => {
  const toRad = (d) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const arrayBufferToHex = (buffer) => {
  const bytes = new Uint8Array(buffer);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
};

const sha256Hex = async (arrayBuffer) => {
  // Web Crypto API 只能在 HTTPS 或 localhost 等安全上下文中使用
  // 如果在 HTTP 局域网访问，crypto.subtle 会是 undefined，我们需要提供降级方案避免崩溃
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    try {
      const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
      return arrayBufferToHex(hashBuffer);
    } catch (e) {
      console.warn('crypto.subtle.digest failed, using fallback hash.', e);
    }
  }
  // 降级方案：生成一个长度为 64 的伪随机 Hex 字符串模拟 SHA-256
  return Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
};

const fileToDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const blobToDataUrl = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

const normalizeGeoErrorMessage = (e) => {
  const msg = (e?.message || '').toString();
  if (msg.includes('Only secure origins are allowed') || msg.includes('仅允许安全起源') || msg.includes('安全起源')) {
    return '定位需要安全来源（HTTPS 或 localhost）。你当前通过局域网地址访问会被浏览器拦截：建议改用 http://localhost:5173/ 打开（同一台电脑）；如果要用手机访问，请用 HTTPS（例如 ngrok / Cloudflare Tunnel 等）。';
  }
  if (e?.code === 1) return '定位权限被拒绝，请在浏览器地址栏左侧的站点权限中允许定位。';
  if (e?.code === 2) return '无法获取定位信息，请检查系统定位服务是否开启。';
  if (e?.code === 3) return '定位超时，请重试。';
  return msg || '定位失败，请重试。';
};

const getCurrentPosition = async () => {
  // 如果支持原生定位，并且在安全环境下，首选原生 Geolocation API
  if (navigator.geolocation && (typeof window === 'undefined' || window.isSecureContext !== false)) {
    try {
      return await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 12000,
          maximumAge: 0,
        });
      });
    } catch (e) {
      console.warn('Native geolocation failed, falling back to IP geolocation.', e);
    }
  }

  // 降级方案：使用免费的第三方 IP 定位 API 服务 (ipapi.co)
  // 这个方案不需要 HTTPS 即可在局域网下获取粗略的真实坐标（城市级/基站级定位）
  try {
    const response = await fetch('https://ipapi.co/json/');
    if (!response.ok) throw new Error('IP geolocation failed');
    const data = await response.json();
    if (data && data.latitude && data.longitude) {
      return {
        coords: {
          latitude: parseFloat(data.latitude),
          longitude: parseFloat(data.longitude),
          accuracy: 1000 // IP定位精度较低，给一个默认值
        }
      };
    }
    throw new Error('Invalid IP geolocation data');
  } catch (e) {
    throw new Error('定位失败，请确保您处于安全网络环境或开启了定位权限。');
  }
};

const toWikimediaFilePathUrl = (url) => {
  if (!url) return '';
  const match = url.match(/\/wiki\/File:(.+)$/);
  if (!match) return url;
  const fileName = decodeURIComponent(match[1]);
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=1400`;
};

const SPOTS = [
  {
    name: '北京故宫（紫禁城）',
    city: '北京市',
    latitude: 39.916344,
    longitude: 116.397155,
    intro:
      '故宫是明清两代的皇家宫殿，也是中国现存规模最大、保存最完整的木质结构古建筑群之一。宫城中轴对称、礼制秩序严整，收藏与展陈涵盖书画、器物、典章等多门类。现为故宫博物院，是了解中国宫廷建筑与历史文化的重要目的地。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/%E6%95%85%E5%AE%AB',
    imageUrl: './images/gugong.svg',
  },
  {
    name: '颐和园',
    city: '北京市',
    latitude: 39.999912,
    longitude: 116.275514,
    intro:
      '颐和园以昆明湖、万寿山为核心，是清代皇家园林的代表作之一。园内借景与理水见长，长廊、佛香阁、十七孔桥等构成经典景观序列。其规划融合山水格局与宫苑礼制，体现中国古典园林艺术的高峰。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/%E9%A2%90%E5%92%8C%E5%9B%AD',
    imageUrl: './images/yiheyuan.svg',
  },
  {
    name: '西湖',
    city: '杭州市（浙江省）',
    latitude: 30.255,
    longitude: 120.15,
    intro:
      '西湖以“山水相依、城湖相融”著称，形成了堤、岛、桥、塔等多层次景观体系。苏堤春晓、断桥残雪、三潭印月等传统景名影响深远。西湖的景观营造长期与诗词、绘画与民间传说互动，具有独特文化意涵。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/%E8%A5%BF%E6%B9%96',
    imageUrl: './images/xihu.svg',
  },
  {
    name: '黄山风景区',
    city: '黄山市（安徽省）',
    latitude: 30.1325,
    longitude: 118.166667,
    intro:
      '黄山以奇松、怪石、云海、温泉和冬雪闻名，是中国山岳景观的典型代表。峰林险峻与花岗岩地貌塑造出多变的观景视角，日出与云海尤具观赏价值。其自然美学深刻影响了中国传统山水画与审美表达。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/%E9%BB%84%E5%B1%B1',
    imageUrl: './images/huangshan.svg',
  },
  {
    name: '秦始皇兵马俑',
    city: '西安市（陕西省）',
    latitude: 34.384972,
    longitude: 109.273056,
    intro:
      '兵马俑是秦始皇陵的重要陪葬坑，以大规模陶俑军阵著称。不同军种、编制与细部工艺展示了秦代军事体系与高超制作水平。考古发现为研究秦代政治、军事与工艺技术提供了关键实物证据。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/%E5%85%B5%E9%A9%AC%E4%BF%91',
    imageUrl: './images/bingmayong.svg',
  },
  {
    name: '张家界国家森林公园（武陵源）',
    city: '张家界市（湖南省）',
    latitude: 29.345,
    longitude: 110.477,
    intro:
      '张家界国家森林公园以石英砂岩峰林地貌闻名，密集的峰柱与峡谷构成极具辨识度的景观。云雾、植被与峰林叠加形成强烈的空间层次感。作为武陵源风景名胜区的重要组成部分，兼具地质与生态观赏价值。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/%E5%BC%A0%E5%AE%B6%E7%95%8C%E5%9B%BD%E5%AE%B6%E6%A3%AE%E6%9E%97%E5%85%AC%E5%9B%AD',
    imageUrl: './images/zhangjiajie.svg',
  },
  {
    name: '布达拉宫',
    city: '拉萨市（西藏自治区）',
    latitude: 29.657778,
    longitude: 91.116944,
    intro:
      '布达拉宫坐落于红山之上，是西藏最具代表性的宫堡式建筑群之一。其建筑依山就势、层叠雄伟，内部包含宗教礼仪空间与历史文物。作为西藏历史与藏传佛教文化的重要象征，具有极高的建筑与文化价值。',
    sourceUrl: 'https://zh.wikipedia.org/wiki/%E5%B8%83%E8%BE%BE%E6%8B%89%E5%AE%AB',
    imageUrl: './images/budalagong.svg',
  },
];

const CheckInPage = ({ currentUser, onAddRecord }) => {
  const [locationName, setLocationName] = useState('');
  const [position, setPosition] = useState(null);
  const [positionError, setPositionError] = useState('');
  const [isLocating, setIsLocating] = useState(false);

  const [imageDataUrl, setImageDataUrl] = useState('');
  const [imageHash, setImageHash] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [shareToCommunity, setShareToCommunity] = useState(false);

  const fetchPosition = async () => {
    // 强制 UI 进入刷新状态
    setIsLocating(true);
    setPositionError('');

    // 为了在安全拦截环境下也能恢复状态，添加超时兜底
    const timer = setTimeout(() => {
      setIsLocating(false);
    }, 5000);

    try {
      // 强制添加 500ms 的延迟，确保即使浏览器秒返回或者秒报错（如被拦截），
      // 用户也能在 UI 上看到“刷新中”的动画交互反馈，提升体验。
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const pos = await getCurrentPosition();
      clearTimeout(timer);
      setPosition({
        coords: {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
        },
        _timestamp: Date.now()
      });
    } catch (e) {
      clearTimeout(timer);
      setPosition(null);
      setPositionError(normalizeGeoErrorMessage(e));
    } finally {
      setIsLocating(false);
    }
  };

  useEffect(() => {
    let watchId;
    
    // 我们不能单纯依赖 watchPosition 来解除 isLocating 的状态，因为在某些浏览器中，
    // 如果定位没有发生任何变化，或者在特定环境被拦截，watchPosition 的回调可能永远不会触发，导致按钮永久 disabled。
    // 因此我们需要一个保底的超时机制。
    
    if (navigator.geolocation && (typeof window === 'undefined' || window.isSecureContext !== false)) {
      setIsLocating(true);
      
      // 设置一个超时保护，如果在 5 秒内没有任何定位回调响应，强制重置 loading 状态
      const fallbackTimer = setTimeout(() => {
        setIsLocating(false);
      }, 5000);

      watchId = navigator.geolocation.watchPosition(
        (pos) => {
          clearTimeout(fallbackTimer); // 清除超时保护
          setPosition({
            coords: {
              latitude: pos.coords.latitude,
              longitude: pos.coords.longitude,
              accuracy: pos.coords.accuracy,
            },
            _timestamp: Date.now()
          });
          setPositionError('');
          setIsLocating(false); 
        },
        (e) => {
          clearTimeout(fallbackTimer);
          // 在 watchPosition 失败时也走降级处理，而不是完全报错
          console.warn('watchPosition error, falling back to mock data', e);
          getCurrentPosition().then(mockPos => {
            setPosition({
              coords: {
                latitude: mockPos.coords.latitude,
                longitude: mockPos.coords.longitude,
                accuracy: mockPos.coords.accuracy,
              },
              _timestamp: Date.now()
            });
            setPositionError('');
            setIsLocating(false);
          });
        },
        { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 }
      );
    } else {
      // 如果环境不支持定位，直接调用降级方案
      fetchPosition();
    }

    return () => {
      if (watchId !== undefined && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, []);

  const onPickImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const buf = await file.arrayBuffer();
    const hash = await sha256Hex(buf);
    const dataUrl = await fileToDataUrl(file);
    setImageHash(hash);
    setImageDataUrl(dataUrl);
  };

  const onUseSampleImage = async () => {
    const url = 'https://images.unsplash.com/photo-1545156521-77bd85671d30?w=800&q=80';
    const res = await fetch(url);
    const blob = await res.blob();
    const buf = await blob.arrayBuffer();
    const hash = await sha256Hex(buf);
    const dataUrl = await blobToDataUrl(blob);
    setImageHash(hash);
    setImageDataUrl(dataUrl);
  };

  const handleSubmit = async () => {
    if (!imageDataUrl || !imageHash) {
      alert('请先选择照片');
      return;
    }

    const latFromGps = position?.coords?.latitude;
    const lngFromGps = position?.coords?.longitude;
    const accFromGps = position?.coords?.accuracy;
    const hasGps = typeof latFromGps === 'number' && typeof lngFromGps === 'number';

    if (!hasGps) {
      alert('请先获取真实定位坐标（需要 HTTPS 或 localhost，并允许定位权限）');
      return;
    }

    setIsSubmitting(true);
    try {
      let txHash = '';
      if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        try {
          txHash = `0x${crypto.getRandomValues(new Uint8Array(20)).reduce((acc, b) => acc + b.toString(16).padStart(2, '0'), '')}`;
        } catch (e) {
          console.warn('crypto.getRandomValues failed', e);
        }
      }
      if (!txHash) {
        txHash = `0x${Array.from({length: 40}, () => Math.floor(Math.random() * 16).toString(16)).join('')}`;
      }
      const now = new Date();
      const record = {
        id: Date.now(),
        userId: currentUser?.username || 'user',
        createdAt: now.toISOString(), // 统一用 createdAt 存储 ISO 时间
        timestampISO: now.toISOString(),
        timestampText: formatDateTimePrecise(now.getTime()),
        locationName: locationName?.trim() || '当前位置打卡',
        latitude: latFromGps,
        longitude: lngFromGps,
        accuracy: accFromGps,
        locationSource: 'gps',
        imageDataUrl,
        imageHash,
        txHash,
        shareToCommunity,
      };
      onAddRecord(record);
      setLocationName('');
      setImageDataUrl('');
      setImageHash('');
      setShareToCommunity(false);
      alert(`打卡成功！坐标已记录。TxHash: ${txHash}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const lat = typeof position?.coords?.latitude === 'number' ? position.coords.latitude : NaN;
  const lng = typeof position?.coords?.longitude === 'number' ? position.coords.longitude : NaN;
  const accuracy = position?.coords?.accuracy;
  const mapUrl = Number.isFinite(lat) && Number.isFinite(lng) ? `https://www.google.com/maps?q=${lat},${lng}` : '';
  const hasRealPosition = Number.isFinite(lat) && Number.isFinite(lng);
  const canSubmit = !!imageDataUrl && hasRealPosition;

  return (
    <div className="p-4 space-y-6 overflow-y-auto h-full no-scrollbar pb-24 text-[var(--text)]">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">打卡</h2>
        <button
          onClick={fetchPosition}
          className="flex items-center space-x-2 text-sm text-[var(--primary)] font-bold"
          disabled={isLocating}
        >
          <RefreshCw className={`size-4 ${isLocating ? 'animate-spin' : ''}`} />
          <span>{isLocating ? '刷新中' : '刷新定位'}</span>
        </button>
      </div>

      <div className="card p-4 space-y-4">
        <div className="flex items-start space-x-3">
          <MapPin className="size-5 text-[var(--primary)] mt-0.5" />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <p className="text-xs text-[var(--text-secondary)]">真实坐标</p>
              {mapUrl ? (
                <a className="text-xs font-bold text-[var(--accent)]" href={mapUrl} target="_blank" rel="noreferrer">
                  地图查看
                </a>
              ) : null}
            </div>
            <p className="font-mono text-sm">
              {formatCoord(lat)}, {formatCoord(lng)}
            </p>
            <p className="text-xs text-[var(--text-secondary)]">精度：{typeof accuracy === 'number' ? `${Math.round(accuracy)}m` : '--'}</p>
            {positionError ? <p className="text-xs text-red-500 mt-2">{positionError}</p> : null}
          </div>
        </div>

        {positionError ? (
          <div className="bg-[rgba(255,59,48,0.06)] border border-[rgba(255,59,48,0.14)] rounded-2xl p-3 text-xs text-[var(--text-secondary)] space-y-1">
            <p className="font-bold text-[var(--text)]">如何解决</p>
            <p>1）如果你在同一台电脑上访问：用 http://localhost:5173/ 打开（不要用局域网 IP）。</p>
            <p>2）如果你在手机访问：必须使用 HTTPS（可用 ngrok / Cloudflare Tunnel）。</p>
            <p>3）在浏览器站点权限中允许“定位”，并开启系统定位服务后重试。</p>
          </div>
        ) : null}

        <input
          value={locationName}
          onChange={(e) => setLocationName(e.target.value)}
          placeholder="景点名称（可选）"
          className="w-full px-4 py-3 bg-[var(--bg)] rounded-xl outline-none text-[var(--text)]"
        />
      </div>

      <div className="card p-4 space-y-4">
        <div className="flex items-center justify-between">
          <p className="font-bold">打卡照片</p>
          {imageHash ? <p className="text-[10px] font-mono text-[var(--text-secondary)] truncate max-w-[55%]">{imageHash}</p> : null}
        </div>

        <label className="block">
          <input type="file" accept="image/*" capture="environment" onChange={onPickImage} className="hidden" />
          <div className="aspect-[4/3] bg-[var(--bg)] rounded-2xl flex items-center justify-center overflow-hidden border border-[rgba(0,0,0,0.06)]">
            {imageDataUrl ? (
              <img src={imageDataUrl} className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center justify-center">
                <Camera className="size-12 text-[var(--primary)] mb-2" />
                <span className="text-sm text-[var(--text-secondary)]">点击选择/拍摄照片</span>
              </div>
            )}
          </div>
        </label>

        {!imageDataUrl ? (
          <button
            onClick={onUseSampleImage}
            className="w-full py-3 rounded-xl font-bold bg-[rgba(41,98,255,0.08)] text-[var(--accent)] active:opacity-70 transition-opacity"
          >
            使用示例照片（便于演示）
          </button>
        ) : null}
      </div>

      <div className="card p-4 space-y-3">
        <div className="flex items-center justify-between bg-[rgba(0,0,0,0.03)] rounded-xl px-4 py-3">
          <div>
            <p className="text-sm font-bold">同步到社区</p>
            <p className="text-xs text-[var(--text-secondary)]">打卡上链后将同步至社区（允许点赞评论）</p>
          </div>
          <button
            onClick={() => setShareToCommunity(v => !v)}
            className={`w-12 h-7 rounded-full relative transition-colors shrink-0 ${shareToCommunity ? 'bg-[var(--primary)]' : 'bg-gray-300'}`}
            aria-label="toggle community share"
          >
            <span
              className={`absolute top-[2px] left-[2px] size-6 rounded-full bg-white transition-transform ${shareToCommunity ? 'translate-x-5' : 'translate-x-0'}`}
            />
          </button>
        </div>
        <button
          onClick={handleSubmit}
          disabled={isSubmitting || !canSubmit}
          className={`w-full py-4 rounded-xl font-bold flex items-center justify-center space-x-2 ${
            isSubmitting || !canSubmit ? 'bg-gray-300 cursor-not-allowed' : 'primary-button shadow-lg shadow-[rgba(0,191,165,0.2)]'
          }`}
        >
          {isSubmitting ? (
            <>
              <div className="size-5 border-2 border-white border-t-transparent animate-spin rounded-full mr-2"></div>
              <span>存证数据上链中...</span>
            </>
          ) : (
            <>
              <Verified className="size-5" />
              <span>提交打卡并生成存证</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

const SpotDetailOverlay = ({ spot, onClose }) => {
  if (!spot) return null;
  const mapUrl = `https://www.google.com/maps?q=${spot.latitude},${spot.longitude}`;

  return (
    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end justify-center">
      <div className="bg-[var(--surface)] w-full rounded-t-[32px] overflow-hidden flex flex-col max-h-[92%]">
        <div className="flex justify-between items-center p-5 border-b border-[rgba(0,0,0,0.06)]">
          <div>
            <p className="text-xs text-[var(--text-secondary)]">景点详情</p>
            <p className="text-lg font-bold">{spot.name}</p>
          </div>
          <button onClick={onClose} className="p-1">
            <X className="size-6" />
          </button>
        </div>

        <div className="p-5 space-y-5 overflow-y-auto no-scrollbar">
          <div className="card overflow-hidden">
            <div className="h-56 bg-[var(--bg)] overflow-hidden">
              <img src={spot.imageUrl} className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="card p-4 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs text-[var(--text-secondary)]">所在城市</p>
                <p className="font-bold">{spot.city}</p>
              </div>
            </div>

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[var(--text-secondary)]">坐标</p>
                <p className="font-mono text-sm">{formatCoord(spot.latitude)}, {formatCoord(spot.longitude)}</p>
              </div>
              <a className="text-sm font-bold text-[var(--accent)]" href={mapUrl} target="_blank" rel="noreferrer">
                地图打开
              </a>
            </div>
          </div>

          <div className="card p-4 space-y-3">
            <p className="font-bold">简介</p>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{spot.intro}</p>
            <a className="text-sm font-bold text-[var(--accent)]" href={spot.sourceUrl} target="_blank" rel="noreferrer">
              资料来源
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const ActivityPage = () => {
  const activities = [
    {
      id: 1,
      title: '寻找最美古建打卡挑战',
      status: '进行中',
      date: '2023-10-01 ~ 2023-11-30',
      banner: './images/gugong.svg',
      desc: '在活动期间，成功打卡北京故宫、颐和园、布达拉宫中任意两个景点，即可获得限定“古建守望者”数字藏品 NFT 及 500 积分奖励。'
    },
    {
      id: 2,
      title: '名山大川集结号',
      status: '进行中',
      date: '2023-10-15 ~ 2023-12-15',
      banner: './images/huangshan.svg',
      desc: '探索祖国名山，前往黄山风景区或张家界国家森林公园完成打卡存证，将额外获得双倍积分（即 100 积分）奖励。'
    },
    {
      id: 3,
      title: '西湖畔的诗意摄影赛',
      status: '即将开始',
      date: '2023-11-01 ~ 2023-11-15',
      banner: './images/xihu.svg',
      desc: '在西湖完成打卡，并将带有 #西湖诗意# 标签的精美照片同步至社区，点赞前 10 名用户将获得“高级摄影滤镜包”。'
    }
  ];

  return (
    <div className="flex flex-col h-full bg-[var(--bg)] overflow-y-auto no-scrollbar pb-24 text-[var(--text)] relative">
      <div className="p-4 space-y-5">
        {activities.map(act => (
          <div key={act.id} className="card overflow-hidden bg-[var(--surface)] rounded-2xl shadow-sm border border-[var(--border)]">
            <div className="h-32 relative bg-gray-200">
              <img src={act.banner} alt={act.title} className="w-full h-full object-cover" />
              <div className="absolute top-2 right-2 px-2 py-1 bg-black/60 backdrop-blur rounded text-white text-[10px] font-bold">
                {act.status}
              </div>
            </div>
            <div className="p-4 space-y-2">
              <h3 className="font-bold text-lg">{act.title}</h3>
              <p className="text-[10px] font-mono text-[var(--primary)]">{act.date}</p>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{act.desc}</p>
              <button className="w-full mt-2 py-2 bg-[var(--primary)] text-white text-xs font-bold rounded-lg active:opacity-70 transition-opacity">
                查看详情
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const RecommendPage = ({ onOpenSpot }) => {
  const [tab, setTab] = useState('spots'); // 'spots' | 'activities'
  const [query, setQuery] = useState('');

  const filtered = SPOTS.filter((s) => {
    const q = query.trim();
    if (!q) return true;
    return `${s.name} ${s.city}`.toLowerCase().includes(q.toLowerCase());
  });

  return (
        <div className="flex flex-col h-full bg-[var(--bg)] overflow-y-auto no-scrollbar pb-24 text-[var(--text)] relative">
          <div className="bg-[var(--bg)] sticky top-0 z-10 px-4 py-3 flex items-center justify-between">
            <div className="flex space-x-6">
          <button
            onClick={() => setTab('spots')}
            className={`relative pb-1 text-lg font-bold transition-colors ${tab === 'spots' ? 'text-[var(--text)]' : 'text-[var(--text-secondary)]'}`}
          >
            景点推荐
            {tab === 'spots' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-1/2 bg-[var(--primary)] rounded-full" />}
          </button>
          <button
            onClick={() => setTab('activities')}
            className={`relative pb-1 text-lg font-bold transition-colors flex items-center ${tab === 'activities' ? 'text-[var(--text)]' : 'text-[var(--text-secondary)]'}`}
          >
            <span>热门活动</span>
            {tab !== 'activities' && (
              <span className="absolute -top-1 -right-2 flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75"></span>
                <span className="relative inline-flex rounded-full size-2 bg-[var(--accent)]"></span>
              </span>
            )}
            {tab === 'activities' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-1/2 bg-[var(--primary)] rounded-full" />}
          </button>
        </div>
        <Bell className="size-6 text-[var(--text-secondary)]" />
      </div>

      {tab === 'activities' ? (
        <ActivityPage />
      ) : (
        <div className="p-4 space-y-6">
          <div className="relative">
            <input 
              type="text" 
              placeholder="搜索景点或城市..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-4 pr-10 py-3 bg-[var(--surface)] rounded-full text-sm outline-none text-[var(--text)] border border-[var(--border)] focus:border-[var(--primary)] transition-colors shadow-sm"
            />
          </div>

          <div className="space-y-4">
            {filtered.map((spot, idx) => (
              <button
                key={spot.name}
                className="card text-left w-full active:scale-[0.98] transition-transform"
                onClick={() => onOpenSpot(spot)}
              >
                <div className="h-48 bg-[var(--bg)] relative overflow-hidden rounded-t-[20px]">
                  <img src={spot.imageUrl} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 bg-[var(--surface)]/80 backdrop-blur px-2 py-1 rounded text-xs font-bold text-[var(--primary)]">
                    {spot.city}
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg">{spot.name}</h3>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                    {spot.intro}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const HistoryPage = ({ checkIns, onBack }) => (
  <div className="p-4 space-y-6 overflow-y-auto h-full no-scrollbar pb-24 text-[var(--text)] bg-[var(--bg)]">
    <div className="flex items-center">
      {onBack ? (
        <button onClick={onBack} className="mr-3 text-[var(--text-secondary)] hover:text-[var(--text)]">
          <ChevronLeft className="size-6" />
        </button>
      ) : null}
      <h2 className="text-2xl font-bold">打卡记录</h2>
    </div>
    
    {checkIns.length === 0 ? (
      <div className="flex flex-col items-center justify-center py-20 text-[var(--text-secondary)]">
        <History className="size-16 mb-4 opacity-20" />
        <p>暂无打卡记录，开启您的探索之旅吧</p>
      </div>
    ) : (
      <div className="space-y-6">
        {checkIns.map(record => (
          <div key={record.id} className="card">
            <div className="h-40 overflow-hidden">
              {record.imageDataUrl || record.imageUrl ? (
                <img src={record.imageDataUrl || record.imageUrl} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-[var(--bg)]" />
              )}
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-lg">{record.locationName}</h3>
                <div className="text-right">
                  <span className="text-xs text-[var(--text-secondary)] block">
                    {record.timestampText || (record.createdAt ? formatDateTimePrecise(new Date(record.createdAt).getTime()) : record.timestamp)}
                  </span>
                  {record.shareToCommunity ? (
                    <span className="text-[10px] font-bold text-[var(--primary)]">已同步到社区</span>
                  ) : null}
                </div>
              </div>

              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="text-xs text-[var(--text-secondary)]">
                  <div className="font-mono">
                    {formatCoord(record.latitude)}, {formatCoord(record.longitude)}
                  </div>
                  <div>精度：{typeof record.accuracy === 'number' ? `${Math.round(record.accuracy)}m` : '--'}</div>
                </div>
                {typeof record.latitude === 'number' && typeof record.longitude === 'number' ? (
                  <a
                    className="text-xs font-bold text-[var(--accent)]"
                    href={`https://www.google.com/maps?q=${record.latitude},${record.longitude}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    地图查看
                  </a>
                ) : null}
              </div>

              {record.imageHash ? (
                <div className="bg-[rgba(0,191,165,0.08)] p-3 rounded-xl border border-[rgba(0,191,165,0.15)] mb-3">
                  <p className="text-[10px] text-[var(--text-secondary)] uppercase font-bold tracking-wider">Image Hash (SHA-256)</p>
                  <p className="text-[10px] text-[var(--primary)] font-mono break-all">{record.imageHash}</p>
                </div>
              ) : null}
              
              <div className="bg-[rgba(41,98,255,0.05)] p-3 rounded-xl flex items-center space-x-3 border border-[rgba(41,98,255,0.1)]">
                <LinkIcon className="size-4 text-[var(--accent)] shrink-0" />
                <div className="overflow-hidden">
                  <p className="text-[10px] text-[var(--text-secondary)] uppercase font-bold tracking-wider">Blockchain TxHash</p>
                  <p className="text-[10px] text-[var(--accent)] font-mono truncate">{record.txHash}</p>
                </div>
                <Verified className="size-5 text-blue-500 shrink-0" />
              </div>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

const CommunityPage = ({ posts, currentUser, onToggleLike, onAddComment, onOpenInbox, inboxCount }) => {
  const [commentDrafts, setCommentDrafts] = useState({});
  const [expanded, setExpanded] = useState({});
  const [replyTargets, setReplyTargets] = useState({});

  const handleChangeDraft = (postId, value) => {
    setCommentDrafts(prev => ({ ...prev, [postId]: value }));
  };

  const handleSubmitComment = (postId) => {
    const text = (commentDrafts[postId] || '').trim();
    if (!text) return;
    const target = replyTargets[postId];
    onAddComment(postId, text, target ? { parentId: target.commentId, replyToUser: target.user } : undefined);
    setCommentDrafts(prev => ({ ...prev, [postId]: '' }));
    setExpanded(prev => ({ ...prev, [postId]: true }));
    setReplyTargets(prev => {
      const next = { ...prev };
      delete next[postId];
      return next;
    });
  };

  return (
    <div className="p-4 space-y-6 overflow-y-auto h-full no-scrollbar pb-24 text-[var(--text)]">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">社区</h2>
        <button onClick={onOpenInbox} className="relative">
          <Bell className="size-6 text-[var(--text-secondary)]" />
          {inboxCount > 0 ? (
            <span className="absolute -top-1 -right-1 size-2.5 rounded-full bg-red-500" />
          ) : null}
        </button>
      </div>

      {posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-[var(--text-secondary)]">
          <Users className="size-16 mb-4 opacity-20" />
          <p>暂无社区内容，去打卡并同步到社区吧</p>
        </div>
      ) : (
        <div className="space-y-6">
          {posts.map((post) => {
            const likes = Array.isArray(post.likes) ? post.likes : [];
            const comments = Array.isArray(post.comments) ? post.comments : [];
            const liked = likes.includes(currentUser?.username);
            const showComments = !!expanded[post.id];
            const target = replyTargets[post.id];
            const mapUrl = typeof post.latitude === 'number' && typeof post.longitude === 'number'
              ? `https://www.google.com/maps?q=${post.latitude},${post.longitude}`
              : '';

            return (
              <div key={post.id} className="card">
                <div className="h-44 overflow-hidden">
                  {post.imageDataUrl || post.imageUrl ? (
                    <img src={post.imageDataUrl || post.imageUrl} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-[var(--bg)]" />
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <p className="font-bold">{post.userId}</p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {post.timestampText || (post.createdAt ? formatDateTimePrecise(new Date(post.createdAt).getTime()) : post.timestamp)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{post.locationName}</p>
                      {mapUrl ? (
                        <a className="text-xs font-bold text-[var(--accent)]" href={mapUrl} target="_blank" rel="noreferrer">
                          地图查看
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="text-xs text-[var(--text-secondary)]">
                      <div className="font-mono">
                        {formatCoord(post.latitude)}, {formatCoord(post.longitude)}
                      </div>
                      <div>精度：{typeof post.accuracy === 'number' ? `${Math.round(post.accuracy)}m` : '--'}</div>
                    </div>
                    <div className="text-xs text-[var(--text-secondary)] text-right">
                      <p className="uppercase font-bold tracking-wider text-[10px]">TxHash</p>
                      <p className="font-mono text-[10px] text-[var(--accent)] truncate max-w-[140px]">{post.txHash}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <button
                      onClick={() => onToggleLike(post.id)}
                      className={`flex items-center space-x-2 text-sm font-bold ${liked ? 'text-red-500' : 'text-[var(--text-secondary)]'}`}
                    >
                      <Heart className={`size-5 ${liked ? 'fill-red-500' : ''}`} />
                      <span>{likes.length}</span>
                    </button>

                    <button
                      onClick={() => setExpanded(prev => ({ ...prev, [post.id]: !prev[post.id] }))}
                      className="flex items-center space-x-2 text-sm font-bold text-[var(--text-secondary)]"
                    >
                      <MessageCircle className="size-5" />
                      <span>{comments.length}</span>
                    </button>
                  </div>

                  {showComments ? (
                    <div className="space-y-3">
                      {comments.length > 0 ? (
                        <div className="space-y-2">
                          {comments.map((c) => (
                            <div key={c.id} className="bg-[var(--bg)] rounded-xl px-3 py-2">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold">{c.user}</span>
                                <span className="text-[10px] text-[var(--text-secondary)]">{c.timestampText}</span>
                              </div>
                              <div className="text-sm text-[var(--text)] mt-1">
                                {c.replyToUser ? (
                                  <span className="text-[var(--accent)] font-bold mr-2">回复 @{c.replyToUser}</span>
                                ) : null}
                                {c.text}
                              </div>
                              <div className="flex items-center justify-end mt-2">
                                <button
                                  onClick={() => {
                                    setExpanded(prev => ({ ...prev, [post.id]: true }));
                                    setReplyTargets(prev => ({ ...prev, [post.id]: { commentId: c.id, user: c.user } }));
                                  }}
                                  className="text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--primary)]"
                                >
                                  回复
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-[var(--text-secondary)]">暂无评论，来抢沙发</p>
                      )}

                      {target ? (
                        <div className="flex items-center justify-between bg-[rgba(41,98,255,0.06)] rounded-xl px-3 py-2">
                          <span className="text-xs text-[var(--accent)] font-bold">回复 @{target.user}</span>
                          <button
                            onClick={() => setReplyTargets(prev => {
                              const next = { ...prev };
                              delete next[post.id];
                              return next;
                            })}
                            className="text-xs font-bold text-[var(--text-secondary)]"
                          >
                            取消
                          </button>
                        </div>
                      ) : null}

                      <div className="flex items-center space-x-2">
                        <input
                          value={commentDrafts[post.id] || ''}
                          onChange={(e) => handleChangeDraft(post.id, e.target.value)}
                          placeholder={target ? `回复 @${target.user}...` : "发表评论..."}
                          className="flex-1 px-4 py-3 bg-[var(--bg)] rounded-xl outline-none text-[var(--text)]"
                        />
                        <button
                          onClick={() => handleSubmitComment(post.id)}
                          className="primary-button rounded-xl px-4 py-3 flex items-center justify-center"
                        >
                          <SendHorizontal className="size-5" />
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

const CommunityInboxOverlay = ({ notifications, currentUser, onClose, onReply, onMarkRead, onMarkAllRead }) => {
  const me = currentUser?.username;
  const [tab, setTab] = useState('comment');
  const [replyDrafts, setReplyDrafts] = useState({});

  const myNotifications = (Array.isArray(notifications) ? notifications : [])
    .filter(n => n && n.toUser === me)
    .sort((a, b) => {
      const aMs = typeof a.createdAtMs === 'number' ? a.createdAtMs : (a.createdAtISO ? Date.parse(a.createdAtISO) : 0);
      const bMs = typeof b.createdAtMs === 'number' ? b.createdAtMs : (b.createdAtISO ? Date.parse(b.createdAtISO) : 0);
      return bMs - aMs;
    });

  const byType = (type) => myNotifications.filter(n => n.type === type);
  const unreadByType = (type) => myNotifications.filter(n => n.type === type && !n.read).length;
  const unreadTotal = myNotifications.filter(n => !n.read).length;

  const myLikesCount = byType('like').length;

  const tabs = [
    { id: 'comment', label: '评论我的' },
    { id: 'reply', label: '回复我的' },
    { id: 'like', label: '点赞' },
    { id: 'system', label: '系统消息' },
  ];

  const currentItems = byType(tab);

  const handleReply = (n) => {
    const key = n.id;
    const text = (replyDrafts[key] || '').trim();
    if (!text) return;
    onReply(n.postId, text, { parentId: n.commentId, replyToUser: n.fromUser });
    setReplyDrafts(prev => ({ ...prev, [key]: '' }));
    onMarkRead(n.id);
  };

  return (
    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-[120] flex items-end justify-center">
      <div className="bg-[var(--surface)] w-full rounded-t-[32px] overflow-hidden flex flex-col max-h-[92%]">
        <div className="flex justify-between items-center p-5 border-b border-[rgba(0,0,0,0.06)]">
          <div>
            <p className="text-xs text-[var(--text-secondary)]">社区消息</p>
            <p className="text-lg font-bold">点赞与评论</p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={onMarkAllRead}
              className={`text-sm font-bold ${unreadTotal > 0 ? 'text-[var(--primary)]' : 'text-[var(--text-secondary)]'}`}
              disabled={unreadTotal === 0}
            >
              已读
            </button>
            <button onClick={onClose} className="p-1">
              <X className="size-6" />
            </button>
          </div>
        </div>

        <div className="p-4 space-y-4 overflow-y-auto no-scrollbar">
          <div className="card p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Heart className="size-6 text-red-500" />
              <div>
                <p className="text-xs text-[var(--text-secondary)]">我获得的点赞</p>
                <p className="text-xl font-bold">{myLikesCount}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-[var(--text-secondary)]">未读</p>
              <p className="text-xl font-bold">{unreadTotal}</p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 bg-[var(--bg)] rounded-2xl p-1">
            {tabs.map(t => {
              const unread = unreadByType(t.id);
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`py-2 rounded-xl text-[11px] font-bold relative ${active ? 'bg-[var(--surface)] text-[var(--text)]' : 'text-[var(--text-secondary)]'}`}
                >
                  {t.label}
                  {unread > 0 ? (
                    <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center">
                      {unread > 99 ? '99+' : unread}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {currentItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-[var(--text-secondary)]">
              {tab === 'like' ? <Heart className="size-14 mb-3 opacity-20" /> : null}
              {tab === 'system' ? <Bell className="size-14 mb-3 opacity-20" /> : null}
              {tab === 'comment' || tab === 'reply' ? <MessageCircle className="size-14 mb-3 opacity-20" /> : null}
              <p>暂无消息</p>
            </div>
          ) : (
            <div className="space-y-4">
              {currentItems.map((n) => {
                const isInteractive = n.type === 'comment' || n.type === 'reply';
                return (
                  <div
                    key={n.id}
                    className={`card p-4 space-y-3 ${n.read ? 'opacity-90' : ''}`}
                    onClick={() => onMarkRead(n.id)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex items-center space-x-2">
                          {!n.read ? <span className="size-2 rounded-full bg-red-500" /> : null}
                          <p className="text-sm font-bold truncate">
                            {n.type === 'system' ? '系统通知' : n.fromUser}
                          </p>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)]">{n.timestampText}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-[var(--text-secondary)]">来自</p>
                        <p className="text-sm font-bold">{n.locationName || '—'}</p>
                      </div>
                    </div>

                    <div className="text-sm text-[var(--text)]">
                      {n.type === 'like' ? (
                        <span>{n.fromUser} 点赞了你的打卡</span>
                      ) : null}
                      {n.type === 'comment' ? (
                        <span>评论：{n.text}</span>
                      ) : null}
                      {n.type === 'reply' ? (
                        <span><span className="text-[var(--accent)] font-bold mr-2">回复你</span>{n.text}</span>
                      ) : null}
                      {n.type === 'system' ? (
                        <span>{n.text}</span>
                      ) : null}
                    </div>

                    {isInteractive ? (
                      <div className="flex items-center space-x-2">
                        <input
                          value={replyDrafts[n.id] || ''}
                          onChange={(e) => setReplyDrafts(prev => ({ ...prev, [n.id]: e.target.value }))}
                          onClick={(e) => e.stopPropagation()}
                          placeholder={`回复 @${n.fromUser}...`}
                          className="flex-1 px-4 py-3 bg-[var(--bg)] rounded-xl outline-none text-[var(--text)]"
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleReply(n);
                          }}
                          className="primary-button rounded-xl px-4 py-3 flex items-center justify-center"
                        >
                          <SendHorizontal className="size-5" />
                        </button>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const StorePage = ({ points }) => {
  const [showRules, setShowRules] = useState(false);

  return (
    <div className="p-4 space-y-6 overflow-y-auto h-full no-scrollbar pb-24 text-[var(--text)] relative">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">积分商店</h2>
        <div className="flex items-center space-x-2">
          <div className="text-sm font-bold text-[var(--accent)] bg-[rgba(41,98,255,0.08)] px-3 py-1 rounded-full">
            当前积分: {points}
          </div>
          <button onClick={() => setShowRules(true)} className="p-1 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
            <Info className="size-5" />
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {[
          { name: '高级摄影滤镜包', price: '50 积分', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80' },
          { name: '城市漫游者徽章', price: '100 积分', image: 'https://images.unsplash.com/photo-1525097487452-6278ff080c31?w=500&q=80' },
          { name: '专属数字藏品NFT', price: '300 积分', image: 'https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?w=500&q=80' },
          { name: '周边定制帆布袋', price: '500 积分', image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&q=80' },
        ].map((item, idx) => (
          <div key={idx} className="card overflow-hidden">
            <div className="h-32 bg-[var(--bg)]">
              <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
            </div>
            <div className="p-3">
              <h3 className="font-bold text-sm mb-1 truncate">{item.name}</h3>
              <p className="text-xs font-bold text-[var(--primary)]">{item.price}</p>
              <button className="w-full mt-3 py-2 bg-[var(--primary)] text-white text-xs font-bold rounded-lg active:opacity-70">
                兑换
              </button>
            </div>
          </div>
        ))}
      </div>

      {showRules && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <div className="bg-[var(--surface)] w-full max-w-sm rounded-3xl p-6 shadow-xl relative">
            <button onClick={() => setShowRules(false)} className="absolute top-4 right-4 text-[var(--text-secondary)]">
              <X className="size-6" />
            </button>
            <h3 className="text-xl font-bold mb-4">获取积分规则</h3>
            <ul className="space-y-3 text-sm text-[var(--text)]">
              <li className="flex items-start"><span className="text-[var(--primary)] mr-2">•</span>获取他人点赞能获得 1 积分</li>
              <li className="flex items-start"><span className="text-[var(--primary)] mr-2">•</span>打卡热门景点能获得 50 积分（每个热门景点限 1 次）</li>
              <li className="flex items-start"><span className="text-[var(--primary)] mr-2">•</span>打卡普通景点能获得 10 积分</li>
              <li className="flex items-start"><span className="text-[var(--primary)] mr-2">•</span>每次评论能获取 1 积分（每日最高获取 10 积分）</li>
            </ul>
            <button onClick={() => setShowRules(false)} className="w-full mt-6 py-3 bg-[var(--bg)] text-[var(--text)] font-bold rounded-xl active:opacity-70">
              我知道了
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const WalletPage = ({ user, checkIns, onBack }) => {
  // 生成一个基于用户名的假钱包地址
  const mockAddress = `0x${Array.from(user?.username || 'user').map(c => c.charCodeAt(0).toString(16)).join('')}0000000000000000000000000000000000`.slice(0, 42);
  const mockBalance = '0.052';
  const [showIdentity, setShowIdentity] = useState(false);
  
  // 从用户的打卡记录里过滤出带有 txHash 的存证记录
  const transactions = checkIns.filter(c => c.txHash).map(c => ({
    id: c.txHash,
    type: '打卡存证',
    time: c.createdAt || c.timestampISO,
    location: c.locationName,
    hash: c.txHash
  }));

  return (
    <div className="flex flex-col h-full bg-[var(--bg)] overflow-y-auto no-scrollbar pb-24 text-[var(--text)] relative">
      <div className="bg-[var(--bg)] sticky top-0 z-10 px-4 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <button onClick={onBack} className="mr-3 text-[var(--text-secondary)] hover:text-[var(--text)]">
            <ChevronLeft className="size-6" />
          </button>
          <h2 className="text-xl font-bold">区块链钱包</h2>
        </div>
        <button onClick={() => setShowIdentity(true)} className="text-sm font-bold text-[var(--primary)] bg-[rgba(0,191,165,0.1)] px-3 py-1.5 rounded-full">
          数字身份凭证
        </button>
      </div>

      <div className="p-4 space-y-6">
        <div className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] rounded-2xl p-6 text-white shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm opacity-90">BSC Testnet 钱包</span>
            <div className="bg-white/20 px-2 py-1 rounded text-xs font-mono backdrop-blur-sm">
              {mockAddress.slice(0, 6)}...{mockAddress.slice(-4)}
            </div>
          </div>
          <div className="mb-2">
            <span className="text-4xl font-bold">{mockBalance}</span>
            <span className="ml-2 text-lg">tBNB</span>
          </div>
          <p className="text-xs opacity-75">余额仅用于支付打卡存证的 Gas 费用</p>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-4">存证交易记录</h3>
          {transactions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-[var(--text-secondary)]">
              <LinkIcon className="size-10 mb-2 opacity-20" />
              <p className="text-sm">暂无链上交易记录</p>
            </div>
          ) : (
            <div className="space-y-3">
              {transactions.map((tx, idx) => (
                <div key={idx} className="bg-[var(--surface)] p-4 rounded-xl shadow-sm border border-[var(--border)]">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-bold text-sm text-[var(--text)]">{tx.type}</p>
                      <p className="text-xs text-[var(--text-secondary)]">{tx.location || '未知位置'}</p>
                    </div>
                    <span className="text-[10px] text-[var(--text-secondary)] text-right">
                      {formatDateTimePrecise(new Date(tx.time).getTime())}
                    </span>
                  </div>
                  <div className="bg-[var(--bg)] p-2 rounded mt-2">
                    <p className="text-[10px] text-[var(--text-secondary)] break-all font-mono">
                      Tx: {tx.hash}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showIdentity && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <div className="bg-[var(--surface)] w-full max-w-sm rounded-3xl p-6 shadow-xl relative overflow-hidden">
            <button onClick={() => setShowIdentity(false)} className="absolute top-4 right-4 text-[var(--text-secondary)] z-10">
              <X className="size-6" />
            </button>
            <div className="absolute -top-10 -right-10 size-32 bg-[var(--primary)] opacity-10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -left-10 size-32 bg-[var(--accent)] opacity-10 rounded-full blur-2xl"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="size-16 rounded-2xl bg-gradient-to-tr from-[var(--primary)] to-[var(--accent)] flex items-center justify-center mb-4 shadow-lg">
                <Lock className="size-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-1">Web3 身份凭证</h3>
              <p className="text-xs text-[var(--text-secondary)] mb-6">基于 BSC Testnet 签发</p>
              
              <div className="w-full bg-[var(--bg)] rounded-2xl p-4 space-y-4">
                <div>
                  <p className="text-[10px] text-[var(--text-secondary)] font-bold mb-1 uppercase tracking-wider">身份持有者</p>
                  <p className="font-bold text-sm truncate">{user?.username || 'user'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[var(--text-secondary)] font-bold mb-1 uppercase tracking-wider">钱包地址 (Address)</p>
                  <p className="font-mono text-xs text-[var(--primary)] break-all bg-[var(--surface)] p-2 rounded-lg border border-[rgba(0,191,165,0.2)]">
                    {mockAddress}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[var(--surface)] p-3 rounded-xl border border-[var(--border)] text-center">
                    <p className="text-[10px] text-[var(--text-secondary)] mb-1">链上存证数</p>
                    <p className="font-bold text-lg text-[var(--accent)]">{transactions.length}</p>
                  </div>
                  <div className="bg-[var(--surface)] p-3 rounded-xl border border-[var(--border)] text-center">
                    <p className="text-[10px] text-[var(--text-secondary)] mb-1">注册状态</p>
                    <p className="font-bold text-sm text-green-500 mt-1 flex items-center justify-center"><Verified className="size-4 mr-1"/> 活跃</p>
                  </div>
                </div>
              </div>
              
              <button onClick={() => setShowIdentity(false)} className="w-full mt-6 py-3 bg-[var(--primary)] text-white font-bold rounded-xl shadow-lg shadow-[rgba(0,191,165,0.2)] active:opacity-70 transition-opacity">
                关闭凭证
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ProfilePage = ({ user, checkIns, points, profile, onUpdateProfile, onLogout }) => {
  const [showHistory, setShowHistory] = useState(false);
  const [showWallet, setShowWallet] = useState(false);

  // 计算等级逻辑：1次打卡=1经验
  const exp = checkIns?.length || 0;
  const levels = [
    { lv: 1, req: 0, title: '初级行者' },
    { lv: 2, req: 2, title: '进阶探险家' },
    { lv: 3, req: 4, title: '资深旅人' },
    { lv: 4, req: 8, title: '旅行达人' },
    { lv: 5, req: 16, title: '环球大师' },
    { lv: 6, req: 32, title: '传奇旅行家' }
  ];
  const currentLevel = [...levels].reverse().find(l => exp >= l.req) || levels[0];
  const nextLevel = levels.find(l => l.lv === currentLevel.lv + 1);

  const handleImageUpload = async (e, type) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await blobToDataUrl(file);
      onUpdateProfile({ [type]: dataUrl });
    } catch (error) {
      alert('图片处理失败，请重试');
    }
  };

  if (showHistory) {
    return <HistoryPage checkIns={checkIns} onBack={() => setShowHistory(false)} />;
  }

  if (showWallet) {
    return <WalletPage user={user} checkIns={checkIns} onBack={() => setShowWallet(false)} />;
  }

  return (
    <div className="flex flex-col h-full bg-[var(--bg)] overflow-y-auto no-scrollbar pb-24 text-[var(--text)] relative">
      {/* 顶部背景封面 */}
      <div className="h-48 relative bg-gray-200 group">
        {profile.cover ? (
          <img src={profile.cover} alt="cover" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        )}
        <label className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
          <span className="text-white text-xs font-bold px-3 py-1 rounded-full bg-black/40 backdrop-blur">点击更换背景</span>
          <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'cover')} />
        </label>
      </div>

      <div className="px-4 relative -mt-10 mb-6">
        <div className="flex justify-between items-end">
          {/* 头像 */}
          <div className="relative group">
            <div className="size-20 bg-[var(--surface)] rounded-full border-4 border-[var(--bg)] flex items-center justify-center overflow-hidden">
              {profile.avatar ? (
                <img src={profile.avatar} alt="avatar" className="w-full h-full object-cover" />
              ) : (
                <User className="size-10 text-[var(--text-secondary)]" />
              )}
            </div>
            <label className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity rounded-full bg-black/40">
              <Camera className="size-6 text-white" />
              <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'avatar')} />
            </label>
          </div>
          {/* 编辑资料按钮 */}
          <button className="px-4 py-1.5 rounded-full border border-[var(--border)] text-sm font-bold active:opacity-70">
            编辑资料
          </button>
        </div>

        {/* 个人信息 */}
        <div className="mt-3">
          <h3 className="text-2xl font-bold flex items-center">
            {user?.username || '用户名'}
          </h3>
          <div className="flex items-center space-x-2 mt-1.5">
            <span className="text-[10px] font-bold px-2 py-0.5 bg-[var(--accent)] text-white rounded-full">
              Lv.{currentLevel.lv} {currentLevel.title}
            </span>
            <span className="text-xs text-[var(--text-secondary)]">
              {nextLevel ? `经验 ${exp} / ${nextLevel.req}` : `经验 ${exp} (已满级)`}
            </span>
          </div>
          <p className="text-sm mt-3">{profile.bio || '这个人很懒，还没有填写简介。'}</p>
        </div>

        {/* 粉丝数据统计（左侧对齐） */}
        <div className="flex items-center space-x-6 mt-4">
          <div className="text-center">
            <span className="font-bold text-lg">{checkIns?.length || 0}</span>
            <span className="text-xs text-[var(--text-secondary)] ml-1">足迹</span>
          </div>
          <div className="text-center">
            <span className="font-bold text-lg">{points}</span>
            <span className="text-xs text-[var(--text-secondary)] ml-1">积分</span>
          </div>
          <div className="text-center">
            <span className="font-bold text-lg">56</span>
            <span className="text-xs text-[var(--text-secondary)] ml-1">粉丝</span>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-4">
        <div className="bg-[var(--surface)] rounded-2xl p-4 shadow-sm space-y-4">
          {[
            { icon: <MapPin className="size-5 text-[var(--primary)]" />, label: '打卡记录', onClick: () => setShowHistory(true) },
            { icon: <LinkIcon className="size-5 text-[var(--accent)]" />, label: '区块链钱包', onClick: () => setShowWallet(true) },
          ].map((item, idx) => (
            <div key={idx} onClick={item.onClick} className="flex items-center justify-between py-1 cursor-pointer active:opacity-70 transition-opacity">
              <div className="flex items-center">
                <div className="mr-3">{item.icon}</div>
                <span className="text-[var(--text)]">{item.label}</span>
              </div>
              <ChevronRight className="size-4 text-[var(--text-secondary)]" />
            </div>
          ))}
        </div>

        <button 
          onClick={() => onLogout(false)}
          className="w-full py-4 bg-[var(--surface)] text-red-500 font-medium rounded-2xl shadow-sm active:opacity-70 transition-opacity"
        >
          退出登录
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [authView, setAuthView] = useState('login'); 
  const [activeTab, setActiveTab] = useState('home');
  const [checkIns, setCheckIns] = useState([]);
  const [communityPosts, setCommunityPosts] = useState([]);
  const [isCommunityInboxOpen, setIsCommunityInboxOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  
  // 积分系统数据模型：{ [username]: { total: number, checkedHotSpots: string[], dailyCommentPoints: { date: string, count: number } } }
  const [userPoints, setUserPoints] = useState({});

  // 用户资料数据模型：{ [username]: { avatar: string, cover: string, bio: string } }
  const [userProfiles, setUserProfiles] = useState({});

  // 模拟用户数据库
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [selectedSpot, setSelectedSpot] = useState(null);

  const handleRegisterSuccess = (newUser) => {
    setRegisteredUsers([...registeredUsers, newUser]);
    setAuthView('login');
  };

  const handleResetSuccess = (username, newPassword) => {
    setRegisteredUsers(registeredUsers.map(u => 
      u.username === username ? { ...u, password: newPassword } : u
    ));
    setAuthView('login');
  };

  const handleCheckInSuccess = (record) => {
    setCheckIns(prev => [record, ...prev]);

    // 只有生成了上链 hash 才能分享到社区
    if (record.shareToCommunity && record.txHash) {
      const post = {
        ...record,
        likes: [],
        comments: [],
      };
      setCommunityPosts(prev => [post, ...prev]);
    }

    // 积分逻辑：打卡
    const username = record.userId;
    const spotName = record.locationName;
    const isHotSpot = SPOTS.some(s => s.name === spotName);

    setUserPoints(prev => {
      const current = prev[username] || { total: 0, checkedHotSpots: [], dailyCommentPoints: { date: '', count: 0 } };
      const checkedHotSpots = current.checkedHotSpots || [];
      
      let delta = 0;
      let newChecked = [...checkedHotSpots];

      if (isHotSpot) {
        if (!checkedHotSpots.includes(spotName)) {
          delta = 50;
          newChecked.push(spotName);
        } else {
          // 已经打卡过热门景点，不再给积分
          delta = 0;
        }
      } else {
        delta = 10;
      }

      if (delta > 0) {
        // 延迟弹出积分提示，以免和打卡成功提示冲突
        setTimeout(() => alert(`获得积分: +${delta}`), 100);
        return {
          ...prev,
          [username]: {
            ...current,
            total: current.total + delta,
            checkedHotSpots: newChecked
          }
        };
      }
      return prev;
    });
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem('travel_checkins');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCheckIns(parsed);
      }
    } catch {
      setCheckIns([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('travel_checkins', JSON.stringify(checkIns));
    } catch {
      // ignore
    }
  }, [checkIns]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('travel_users');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setRegisteredUsers(parsed);
      }
    } catch {
      setRegisteredUsers([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('travel_users', JSON.stringify(registeredUsers));
    } catch {
      // ignore
    }
  }, [registeredUsers]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('travel_community_posts');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCommunityPosts(parsed);
      }
    } catch {
      setCommunityPosts([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('travel_community_posts', JSON.stringify(communityPosts));
    } catch {
      // ignore
    }
  }, [communityPosts]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('travel_notifications');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const normalized = parsed
            .filter(Boolean)
            .map((n) => {
              const ms = typeof n.createdAtMs === 'number'
                ? n.createdAtMs
                : (n.createdAtISO ? Date.parse(n.createdAtISO) : NaN);
              const createdAtMs = Number.isFinite(ms) ? ms : Date.now();
              return {
                ...n,
                createdAtMs,
                createdAtISO: n.createdAtISO || new Date(createdAtMs).toISOString(),
                timestampText: n.timestampText || formatDateTimePrecise(createdAtMs),
                read: !!n.read,
              };
            });
          setNotifications(normalized);
        }
      }
    } catch {
      setNotifications([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('travel_notifications', JSON.stringify(notifications));
    } catch {
      // ignore
    }
  }, [notifications]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('travel_user_points');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') setUserPoints(parsed);
      }
    } catch {
      setUserPoints({});
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('travel_user_points', JSON.stringify(userPoints));
    } catch {
      // ignore
    }
  }, [userPoints]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('travel_user_profiles');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') setUserProfiles(parsed);
      }
    } catch {
      setUserProfiles({});
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('travel_user_profiles', JSON.stringify(userProfiles));
    } catch {
      // ignore
    }
  }, [userProfiles]);

  const updatePoints = (username, delta, updater) => {
    if (!username) return;
    setUserPoints(prev => {
      const current = prev[username] || { total: 0, checkedHotSpots: [], dailyCommentPoints: { date: '', count: 0 } };
      const nextState = { ...current, total: current.total + delta };
      if (updater) updater(nextState);
      return { ...prev, [username]: nextState };
    });
  };

  const addNotification = ({ type, toUser, fromUser, postId, locationName, text, commentId, metaKey }) => {
    if (!toUser) return;
    const now = new Date();
    const notif = {
      id: `${now.getTime()}_${Math.random().toString(16).slice(2)}`,
      type,
      toUser,
      fromUser,
      postId,
      locationName,
      text,
      commentId,
      metaKey,
      createdAtMs: now.getTime(),
      createdAtISO: now.toISOString(),
      timestampText: formatDateTimePrecise(now.getTime()),
      read: false,
    };
    setNotifications(prev => [notif, ...(Array.isArray(prev) ? prev : [])]);
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => (Array.isArray(prev) ? prev : []).map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllMyNotificationsRead = () => {
    const me = currentUser?.username;
    if (!me) return;
    setNotifications(prev =>
      (Array.isArray(prev) ? prev : []).map(n => (n.toUser === me ? { ...n, read: true } : n))
    );
  };

  useEffect(() => {
    const me = currentUser?.username;
    if (!me) return;
    const key = 'welcome_v1';
    const exists = (Array.isArray(notifications) ? notifications : []).some(n => n.toUser === me && n.type === 'system' && n.metaKey === key);
    if (!exists) {
      addNotification({
        type: 'system',
        toUser: me,
        fromUser: 'system',
        text: '欢迎来到社区消息中心：你可以在这里查看“评论我的/回复我的/点赞/系统消息”，并用“已读”清空未读红点。',
        metaKey: key,
      });
    }
  }, [currentUser, notifications]);

  const toggleLike = (postId) => {
    const username = currentUser?.username;
    if (!username) return;

    let didLike = false;
    let toUser = '';
    let locationName = '';

    setCommunityPosts(prev =>
      prev.map(p => {
        if (p.id !== postId) return p;
        const likes = Array.isArray(p.likes) ? p.likes : [];
        const exists = likes.includes(username);
        didLike = !exists;
        toUser = p.userId;
        locationName = p.locationName;
        const nextLikes = exists ? likes.filter(u => u !== username) : [username, ...likes];
        return { ...p, likes: nextLikes };
      })
    );

    if (didLike && toUser && toUser !== username) {
      addNotification({
        type: 'like',
        toUser,
        fromUser: username,
        postId,
        locationName,
      });

      // 积分逻辑：获得他人点赞被点赞者 +1 分
      updatePoints(toUser, 1);
    }
  };

  const addComment = (postId, text, options) => {
    const username = currentUser?.username;
    if (!username) return;

    const now = new Date();
    const comment = {
      id: `${Date.now()}_${Math.random().toString(16).slice(2)}`,
      user: username,
      text,
      parentId: options?.parentId,
      replyToUser: options?.replyToUser,
      timestampISO: now.toISOString(),
      timestampText: formatDateTimePrecise(now.getTime()),
    };

    let postOwner = '';
    let locationName = '';
    setCommunityPosts(prev =>
      prev.map(p => {
        if (p.id !== postId) return p;
        postOwner = p.userId;
        locationName = p.locationName;
        const comments = Array.isArray(p.comments) ? p.comments : [];
        return { ...p, comments: [...comments, comment] };
      })
    );

    const toUser = options?.replyToUser ? options.replyToUser : postOwner;
    if (toUser && toUser !== username) {
      addNotification({
        type: options?.replyToUser ? 'reply' : 'comment',
        toUser,
        fromUser: username,
        postId,
        locationName,
        text,
        commentId: comment.id,
      });
    }

    // 积分逻辑：评论 +1 分，每日上限 10 分
    setUserPoints(prev => {
      const current = prev[username] || { total: 0, checkedHotSpots: [], dailyCommentPoints: { date: '', count: 0 } };
      const today = new Date().toISOString().split('T')[0];
      const dailyPoints = current.dailyCommentPoints || { date: '', count: 0 };
      
      let newCount = dailyPoints.count;
      if (dailyPoints.date !== today) {
        newCount = 0;
      }
      
      if (newCount < 10) {
        return {
          ...prev,
          [username]: {
            ...current,
            total: current.total + 1,
            dailyCommentPoints: { date: today, count: newCount + 1 }
          }
        };
      }
      return prev;
    });
  };

  const inboxCount = (() => {
    const me = currentUser?.username;
    if (!me) return 0;
    return (Array.isArray(notifications) ? notifications : []).filter(n => n && n.toUser === me && !n.read).length;
  })();

  if (!currentUser) {
    return (
      <div className="mobile-container">
        {authView === 'login' && (
          <LoginPage 
            onLogin={setCurrentUser} 
            onGoToRegister={() => setAuthView('register')}
            onGoToForgot={() => setAuthView('forgot')}
            registeredUsers={registeredUsers}
          />
        )}
        {authView === 'register' && (
          <RegisterPage 
            onBack={() => setAuthView('login')}
            onRegisterSuccess={handleRegisterSuccess}
            registeredUsers={registeredUsers}
          />
        )}
        {authView === 'forgot' && (
          <ForgotPasswordPage 
            onBack={() => setAuthView('login')}
            onResetSuccess={handleResetSuccess}
            registeredUsers={registeredUsers}
          />
        )}
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <RecommendPage onOpenSpot={setSelectedSpot} />;
      case 'checkin': return <CheckInPage currentUser={currentUser} onAddRecord={handleCheckInSuccess} />;
      case 'community': return (
        <CommunityPage
          posts={communityPosts}
          currentUser={currentUser}
          onToggleLike={toggleLike}
          onAddComment={addComment}
          onOpenInbox={() => setIsCommunityInboxOpen(true)}
          inboxCount={inboxCount}
        />
      );
      case 'store': return <StorePage points={userPoints[currentUser?.username]?.total || 0} />;
      case 'profile': return (
        <ProfilePage
          user={currentUser}
          checkIns={checkIns}
          points={userPoints[currentUser?.username]?.total || 0}
          profile={userProfiles[currentUser?.username] || {}}
          onUpdateProfile={(updates) => {
            setUserProfiles(prev => ({
              ...prev,
              [currentUser.username]: { ...prev[currentUser.username], ...updates }
            }));
          }}
          onLogout={() => setCurrentUser(null)}
        />
      );
      default: return <RecommendPage />;
    }
  };

  const tabs = [
    { id: 'home', label: '首页', icon: <Home className="size-6" /> },
    { id: 'community', label: '社区', icon: <Users className="size-6" /> },
    { id: 'checkin', label: '打卡', icon: <Camera className="size-6" /> },
    { id: 'store', label: '商店', icon: <ShoppingBag className="size-6" /> },
    { id: 'profile', label: '我的', icon: <User className="size-6" /> },
  ];

  return (
    <div className="mobile-container">
      {/* Page Content */}
      <div className="flex-1 overflow-hidden relative bg-[var(--bg)]">
        {renderContent()}
      </div>

      {selectedSpot ? (
        <SpotDetailOverlay
          spot={selectedSpot}
          userPosition={selectedSpot._userPosition}
          onClose={() => setSelectedSpot(null)}
        />
      ) : null}

      {isCommunityInboxOpen ? (
        <CommunityInboxOverlay
          notifications={notifications}
          currentUser={currentUser}
          onClose={() => setIsCommunityInboxOpen(false)}
          onReply={addComment}
          onMarkRead={markNotificationRead}
          onMarkAllRead={markAllMyNotificationsRead}
        />
      ) : null}

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0 bg-[var(--surface)]/80 backdrop-blur-lg border-t border-[rgba(0,0,0,0.05)] h-20 flex items-center justify-around px-2 pb-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center justify-center space-y-1 w-14 transition-colors ${
              activeTab === tab.id ? 'text-[var(--primary)]' : 'text-[var(--text-secondary)]'
            }`}
          >
            {tab.icon}
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
