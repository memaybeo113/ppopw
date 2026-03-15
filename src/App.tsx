import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  ChevronDown,
  Flame,
  Shield,
  Beaker,
  Wrench,
  CircleAlert,
  ClipboardCheck,
  Users,
  GraduationCap,
  School,
  Camera,
} from "lucide-react";

const features = [
  {
	icon: Shield,
	title: "Mục đích sản phẩm",
	desc: "Hỗ trợ xử lý nhanh các đám cháy nhỏ mới phát sinh, nâng cao ý thức phòng cháy và khả năng ứng phó ban đầu.",
  },
  {
	icon: Beaker,
	title: "Nguyên tắc hoạt động",
	desc: "Sản phẩm STEM mô phỏng nguyên lý ngăn tam giác cháy: giảm nhiệt, hạn chế oxy và cản trở phản ứng cháy lan.",
  },
  {
	icon: Flame,
	title: "Ý nghĩa STEM hoá",
	desc: "Kết hợp khoa học, công nghệ, kỹ thuật và thực hành để tạo ra mô hình học tập gắn với tình huống thực tế.",
  },
];

const processSteps = [
  "Xác định mục tiêu: tạo mô hình bình chữa cháy mini phục vụ học tập và trình bày nguyên lý dập lửa.",
  "Tìm hiểu nguyên nhân gây cháy, tam giác cháy và các phương pháp dập lửa cơ bản.",
  "Lên bản vẽ, chọn vật liệu phù hợp, an toàn và dễ gia công trong môi trường học đường.",
  "Tiến hành lắp ráp mô hình, tối ưu hình dáng, cơ chế phun và độ tiện lợi khi sử dụng.",
  "Thử nghiệm trên mô hình đám cháy nhỏ có kiểm soát, quan sát hiệu quả và rút kinh nghiệm.",
];

const instructions = [
  "Đặt sản phẩm ở vị trí dễ lấy, tránh nơi ẩm ướt hoặc gần nguồn nhiệt cao.",
  "Khi có cháy nhỏ, giữ bình tĩnh, cầm chắc thiết bị và hướng đầu phun vào gốc lửa.",
  "Kích hoạt theo đúng cơ chế của mô hình, di chuyển tia phun quét ngang vùng cháy.",
  "Sau khi xử lý, tiếp tục theo dõi hiện trường để tránh cháy bùng phát trở lại.",
];

const benefits = [
  "Nhỏ gọn, dễ mang theo và dễ bố trí trong lớp học, gia đình hoặc góc học tập.",
  "Giúp học sinh hiểu sâu hơn về nguyên lý phòng cháy chữa cháy thông qua thực hành.",
  "Tăng kỹ năng làm việc nhóm, thiết kế, thử nghiệm và đánh giá sản phẩm STEM.",
  "Góp phần nâng cao nhận thức an toàn cháy nổ trong đời sống hằng ngày.",
];

const warnings = [
  "Sản phẩm phục vụ học tập, trình diễn nguyên lý; không thay thế thiết bị PCCC chuyên dụng trong tình huống thực tế nghiêm trọng.",
  "Chỉ thử nghiệm trong môi trường có kiểm soát, có người hướng dẫn và dụng cụ an toàn đi kèm.",
  "Không thử trên đám cháy lớn, không dùng gần vật liệu dễ nổ hoặc trong không gian kín thiếu thông gió.",
  "Kiểm tra mô hình trước khi thao tác để tránh rò rỉ, hỏng đầu phun hoặc kích hoạt sai cách.",
];

const tests = [
  {
	title: "Lần thử 1",
	desc: "Mô hình hoạt động đúng cơ chế nhưng tia phun chưa ổn định, khoảng cách tác động còn ngắn.",
  },
  {
	title: "Lần thử 2",
	desc: "Sau khi điều chỉnh cấu tạo và thao tác, khả năng xử lý đám cháy mô phỏng được cải thiện rõ rệt.",
  },
  {
	title: "Đánh giá",
	desc: "Sản phẩm đáp ứng tốt mục tiêu học tập STEM: trực quan, dễ thuyết trình, có tính ứng dụng giáo dục cao.",
  },
];

export default function App() {
  const [revealed, setRevealed] = useState(false);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
	if (revealed && contentRef.current) {
	  setTimeout(() => {
		contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
	  }, 280);
	}
  }, [revealed]);

  return (
	<div className="fire-page">
	  <style>{`
		* { box-sizing: border-box; }
		html { scroll-behavior: smooth; }
		body {
		  margin: 0;
		  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
		  background: #120606;
		  color: #fff3ea;
		}
		a { color: inherit; text-decoration: none; }
		.fire-page {
		  min-height: 100vh;
		  background:
			radial-gradient(circle at top, rgba(255,120,32,0.18), transparent 30%),
			radial-gradient(circle at 80% 20%, rgba(255,40,0,0.16), transparent 22%),
			linear-gradient(180deg, #180606 0%, #120606 36%, #0f0b0a 100%);
		  overflow-x: hidden;
		}
		.container { width: min(1180px, calc(100% - 32px)); margin: 0 auto; }
		.glass {
		  background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.04));
		  border: 1px solid rgba(255,255,255,0.12);
		  box-shadow: 0 20px 80px rgba(0,0,0,0.28);
		  backdrop-filter: blur(16px);
		}
		.hero { position: relative; min-height: 100vh; }
		.hero-video {
		  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
		  filter: saturate(1.05) contrast(1.02);
		}
		.hero-overlay {
		  position: absolute; inset: 0;
		  background:
			radial-gradient(circle at center, rgba(255,173,73,0.14), transparent 28%),
			linear-gradient(180deg, rgba(24,6,6,0.12) 0%, rgba(24,6,6,0.56) 45%, rgba(11,5,5,0.92) 100%);
		}
		.hero-content {
		  position: relative; z-index: 2; min-height: 100vh; display: flex; align-items: center; justify-content: center; flex-direction: column; text-align: center;
		  padding: 32px 16px;
		}
		.badge {
		  display: inline-flex; align-items: center; gap: 10px; padding: 10px 16px; border-radius: 999px;
		  background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); color: #ffd9c2; font-size: 14px;
		  backdrop-filter: blur(12px);
		}
		.hero-title {
		  font-size: clamp(40px, 8vw, 88px); line-height: 0.98; font-weight: 800; letter-spacing: -0.03em;
		  max-width: 980px; margin: 22px auto 0;
		  text-shadow: 0 10px 40px rgba(0,0,0,0.4);
		}
		.hero-title span { color: #ffb26c; }
		.hero-text {
		  max-width: 860px; margin: 20px auto 0; color: rgba(255,237,224,0.82); font-size: clamp(16px, 2vw, 20px); line-height: 1.7;
		}
		.play-wrap { margin-top: 34px; position: relative; }
		.play-button {
		  width: 110px; height: 110px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.1);
		  color: white; display: grid; place-items: center; cursor: pointer; position: relative; transition: transform .4s ease, background .4s ease;
		  backdrop-filter: blur(18px); box-shadow: 0 0 0 10px rgba(255,94,0,0.06), 0 0 90px rgba(255,92,0,0.18);
		}
		.play-button:hover { transform: scale(1.08); background: rgba(255,255,255,0.14); }
		.play-button::before {
		  content: ""; position: absolute; inset: -10px; border-radius: inherit; border: 1px solid rgba(255,178,108,0.18);
		  animation: pulseRing 2.2s infinite;
		}
		@keyframes pulseRing {
		  0% { transform: scale(0.96); opacity: .9; }
		  70% { transform: scale(1.16); opacity: 0; }
		  100% { opacity: 0; }
		}
		.hero-hint {
		  position: absolute; bottom: 26px; left: 50%; transform: translateX(-50%); z-index: 2;
		  display: flex; flex-direction: column; align-items: center; gap: 8px; color: rgba(255,226,206,0.72); font-size: 14px;
		}
		.expand-panel {
		  position: absolute; left: 0; right: 0; bottom: 0; z-index: 3; overflow: hidden;
		  border-top: 1px solid rgba(255,255,255,0.12);
		  background: linear-gradient(180deg, rgba(255,116,28,0.18), rgba(17,8,8,0.88));
		  backdrop-filter: blur(18px);
		}
		.expand-inner {
		  width: min(1120px, calc(100% - 32px)); margin: 0 auto; height: 100%; display: flex; align-items: center; justify-content: space-between; gap: 28px; padding: 28px 0;
		}
		.section { padding: 96px 0; position: relative; z-index: 2; }
		.section-label {
		  display: inline-block; font-size: 12px; letter-spacing: .32em; text-transform: uppercase; color: rgba(255,194,163,0.68); margin-bottom: 16px;
		}
		.grid-2 { display: grid; grid-template-columns: 1.15fr .85fr; gap: 28px; align-items: end; }
		.cards-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
		.card { border-radius: 28px; padding: 26px; }
		.icon-box {
		  width: 54px; height: 54px; border-radius: 18px; display: grid; place-items: center;
		  background: linear-gradient(180deg, rgba(255,145,66,0.22), rgba(255,92,0,0.12));
		  border: 1px solid rgba(255,255,255,0.1); margin-bottom: 16px;
		}
		.title-xl { font-size: clamp(28px, 5vw, 54px); line-height: 1.08; margin: 0; }
		.text-soft { color: rgba(255,235,222,0.76); line-height: 1.75; }
		.list { display: grid; gap: 12px; margin-top: 18px; }
		.list-item {
		  display: flex; gap: 12px; align-items: flex-start; padding: 14px 16px; border-radius: 18px;
		  background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
		}
		.pill-button {
		  border: none; border-radius: 999px; padding: 14px 24px; cursor: pointer; font-weight: 700; font-size: 14px; transition: .3s ease;
		}
		.pill-primary { background: linear-gradient(180deg, #ffb36a, #ff6b24); color: #1d0905; box-shadow: 0 10px 30px rgba(255,108,36,0.28); }
		.pill-primary:hover { transform: translateY(-2px); }
		.pill-secondary { background: transparent; color: #fff2e8; border: 1px solid rgba(255,255,255,0.18); }
		.media-grid { display: grid; grid-template-columns: 1.2fr .8fr; gap: 22px; }
		.media-box {
		  min-height: 280px; border-radius: 30px; overflow: hidden; position: relative;
		  background: linear-gradient(180deg, rgba(255,139,66,0.16), rgba(255,255,255,0.03)); border: 1px solid rgba(255,255,255,0.1);
		}
		.media-box img { width: 100%; height: 100%; object-fit: cover; display: block; }
		.media-caption { position: absolute; left: 18px; right: 18px; bottom: 18px; padding: 14px 16px; border-radius: 18px; background: rgba(10,8,8,0.56); border: 1px solid rgba(255,255,255,0.08); }
		.video-placeholder {
		  display: flex; align-items: center; justify-content: center; min-height: 100%; text-align: center; padding: 24px;
		  background:
			radial-gradient(circle at center, rgba(255,154,80,0.15), transparent 28%),
			linear-gradient(180deg, rgba(255,90,31,0.14), rgba(0,0,0,0.18));
		}
		.team-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
		.team-card { border-radius: 24px; padding: 22px; }
		.footer-note { color: rgba(255,214,190,0.62); font-size: 14px; margin-top: 14px; }
		@media (max-width: 920px) {
		  .grid-2, .cards-3, .media-grid, .team-grid { grid-template-columns: 1fr; }
		  .expand-inner { flex-direction: column; align-items: flex-start; justify-content: center; }
		  .section { padding: 74px 0; }
		}
	  `}</style>

	  <section className="hero">
		<video
		  className="hero-video"
		  autoPlay
		  muted
		  loop
		  playsInline
		  poster="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1400&auto=format&fit=crop"
		>
		  <source src="https://www.w3schools.com/howto/rain.mp4" type="video/mp4" />
		</video>
		<div className="hero-overlay" />

		<div className="hero-content container">
		  <motion.div
			initial={{ opacity: 0, y: 24 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.7 }}
			className="badge"
		  >
			<Flame size={16} />
			Dự án STEM phòng cháy chữa cháy
		  </motion.div>

		  <motion.h1
			initial={{ opacity: 0, y: 26 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.85, delay: 0.08 }}
			className="hero-title"
		  >
			Bình Chữa Cháy Mini <span>STEM</span>
		  </motion.h1>

		  <motion.p
			initial={{ opacity: 0, y: 24 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.85, delay: 0.16 }}
			className="hero-text"
		  >
			Một sản phẩm STEM hoá giúp học sinh tiếp cận nguyên lý phòng cháy chữa cháy bằng tư duy khoa học, thiết kế kỹ thuật và thực hành thử nghiệm. Giao diện được thiết kế theo tông màu lửa – đỏ, cam, ánh kim – để thể hiện đúng tinh thần an toàn, khẩn cấp và hành động.
		  </motion.p>

		  <motion.div
			initial={{ opacity: 0, scale: 0.92 }}
			animate={{ opacity: 1, scale: 1 }}
			transition={{ duration: 0.7, delay: 0.28 }}
			className="play-wrap"
		  >
			<button className="play-button" onClick={() => setRevealed(true)} aria-label="Mở nội dung">
			  <Play size={42} fill="currentColor" style={{ marginLeft: 6 }} />
			</button>
		  </motion.div>

		  <div className="hero-hint">
			<span>Nhấn play để mở nội dung dự án</span>
			<ChevronDown size={18} />
		  </div>
		</div>

		<AnimatePresence>
		  {revealed && (
			<motion.div
			  initial={{ height: 0, opacity: 0 }}
			  animate={{ height: "36vh", opacity: 1 }}
			  exit={{ height: 0, opacity: 0 }}
			  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
			  className="expand-panel"
			>
			  <div className="expand-inner">
				<div>
				  <div className="section-label">Mở đầu dự án</div>
				  <h2 style={{ margin: 0, fontSize: "clamp(26px,4vw,44px)", lineHeight: 1.12 }}>
					STEM hoá kiến thức phòng cháy thành một sản phẩm trực quan, dễ hiểu và dễ thuyết trình.
				  </h2>
				</div>
				<button
				  className="pill-button pill-primary"
				  onClick={() => contentRef.current?.scrollIntoView({ behavior: "smooth" })}
				>
				  Xem toàn bộ nội dung
				</button>
			  </div>
			</motion.div>
		  )}
		</AnimatePresence>
	  </section>

	  <div ref={contentRef} className="container">
		<section className="section">
		  <motion.div
			initial={{ opacity: 0, y: 24 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.7 }}
			className="grid-2"
		  >
			<div>
			  <div className="section-label">01. Giới thiệu STEM hoá</div>
			  <h2 className="title-xl">Từ kiến thức lý thuyết đến sản phẩm học tập có thể thử nghiệm</h2>
			  <p className="text-soft" style={{ marginTop: 18 }}>
				STEM hoá là quá trình biến nội dung học thành hoạt động thực hành có sản phẩm cụ thể. Với đề tài bình chữa cháy mini, học sinh không chỉ học về cháy nổ mà còn vận dụng khoa học tự nhiên, tư duy thiết kế, quy trình chế tạo và đánh giá kết quả để tạo ra một mô hình gần với đời sống thực tế.
			  </p>
			</div>
			<div className="glass card">
			  <div className="list">
				<div className="list-item"><Flame size={18} /> <div><strong>Science</strong><br />Tìm hiểu tam giác cháy, nguyên nhân cháy và cơ chế dập lửa.</div></div>
				<div className="list-item"><Beaker size={18} /> <div><strong>Technology</strong><br />Ứng dụng kiến thức về vật liệu và nguyên lý hoạt động của mô hình.</div></div>
				<div className="list-item"><Wrench size={18} /> <div><strong>Engineering</strong><br />Thiết kế, lắp ráp, tinh chỉnh sản phẩm qua các lần thử nghiệm.</div></div>
				<div className="list-item"><ClipboardCheck size={18} /> <div><strong>Mathematics</strong><br />Đo đạc kích thước, ước lượng khoảng cách phun, quan sát và ghi nhận kết quả.</div></div>
			  </div>
			</div>
		  </motion.div>
		</section>

		<section className="section" style={{ paddingTop: 0 }}>
		  <div className="section-label">02. Sản phẩm: Bình chữa cháy mini</div>
		  <div className="cards-3">
			{features.map((item, index) => {
			  const Icon = item.icon;
			  return (
				<motion.div
				  key={item.title}
				  initial={{ opacity: 0, y: 24 }}
				  whileInView={{ opacity: 1, y: 0 }}
				  viewport={{ once: true, amount: 0.15 }}
				  transition={{ duration: 0.55, delay: index * 0.08 }}
				  className="glass card"
				>
				  <div className="icon-box"><Icon size={24} /></div>
				  <h3 style={{ margin: 0, fontSize: 22 }}>{item.title}</h3>
				  <p className="text-soft" style={{ marginTop: 10 }}>{item.desc}</p>
				</motion.div>
			  );
			})}
		  </div>
		</section>

		<section className="section" style={{ paddingTop: 0 }}>
		  <div className="grid-2">
			<motion.div
			  initial={{ opacity: 0, y: 24 }}
			  whileInView={{ opacity: 1, y: 0 }}
			  viewport={{ once: true, amount: 0.2 }}
			  transition={{ duration: 0.7 }}
			  className="glass card"
			>
			  <div className="section-label">Nguyên liệu và các bước chế tạo</div>
			  <p className="text-soft">
				Có thể sử dụng các vật liệu an toàn, dễ kiếm và phù hợp với mục tiêu học tập như vỏ chai nhỏ, ống dẫn, đầu phun mô phỏng, giá đỡ, vật liệu tạo khung và các thành phần phụ trợ khác theo thiết kế của nhóm.
			  </p>
			  <div className="list">
				{processSteps.map((step) => (
				  <div className="list-item" key={step}><Wrench size={18} /> <div>{step}</div></div>
				))}
			  </div>
			</motion.div>

			<motion.div
			  initial={{ opacity: 0, y: 24 }}
			  whileInView={{ opacity: 1, y: 0 }}
			  viewport={{ once: true, amount: 0.2 }}
			  transition={{ duration: 0.7, delay: 0.08 }}
			  className="glass card"
			>
			  <div className="section-label">Hướng dẫn sử dụng</div>
			  <div className="list">
				{instructions.map((step) => (
				  <div className="list-item" key={step}><ClipboardCheck size={18} /> <div>{step}</div></div>
				))}
			  </div>
			</motion.div>
		  </div>
		</section>

		<section className="section" style={{ paddingTop: 0 }}>
		  <div className="grid-2">
			<motion.div
			  initial={{ opacity: 0, y: 24 }}
			  whileInView={{ opacity: 1, y: 0 }}
			  viewport={{ once: true, amount: 0.2 }}
			  transition={{ duration: 0.7 }}
			  className="glass card"
			>
			  <div className="section-label">Lợi ích và công dụng</div>
			  <div className="list">
				{benefits.map((item) => (
				  <div className="list-item" key={item}><Shield size={18} /> <div>{item}</div></div>
				))}
			  </div>
			</motion.div>

			<motion.div
			  initial={{ opacity: 0, y: 24 }}
			  whileInView={{ opacity: 1, y: 0 }}
			  viewport={{ once: true, amount: 0.2 }}
			  transition={{ duration: 0.7, delay: 0.08 }}
			  className="glass card"
			>
			  <div className="section-label">Lưu ý khi dùng</div>
			  <div className="list">
				{warnings.map((item) => (
				  <div className="list-item" key={item}><CircleAlert size={18} /> <div>{item}</div></div>
				))}
			  </div>
			</motion.div>
		  </div>
		</section>

		<section className="section" style={{ paddingTop: 0 }}>
		  <motion.div
			initial={{ opacity: 0, y: 24 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.7 }}
		  >
			<div className="section-label">Hình ảnh / video</div>
			<div className="media-grid">
			  <div className="media-box">
				<img
				  src="https://images.unsplash.com/photo-1593113598332-cd59a93a9c8d?q=80&w=1400&auto=format&fit=crop"
				  alt="Mô phỏng dự án chữa cháy"
				/>
				<div className="media-caption">
				  <strong>Hình ảnh minh hoạ sản phẩm</strong>
				  <div className="footer-note">M có thể thay ảnh này bằng ảnh thật của sản phẩm hoặc poster nhóm.</div>
				</div>
			  </div>
			  <div className="media-box video-placeholder">
				<div>
				  <Camera size={30} />
				  <h3 style={{ marginBottom: 10 }}>Khu vực chèn video thử nghiệm</h3>
				  <p className="text-soft" style={{ maxWidth: 360, margin: "0 auto" }}>
					Có thể thay bằng video mô tả quá trình chế tạo, thao tác sử dụng hoặc clip thử nghiệm dập cháy của nhóm.
				  </p>
				</div>
			  </div>
			</div>
		  </motion.div>
		</section>

		<section className="section" style={{ paddingTop: 0 }}>
		  <motion.div
			initial={{ opacity: 0, y: 24 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.7 }}
			className="glass card"
		  >
			<div className="section-label">Quá trình thử nghiệm – kết quả – đánh giá</div>
			<div className="cards-3">
			  {tests.map((test, index) => (
				<div className="list-item" key={test.title} style={{ minHeight: 170 }}>
				  <div>
					<div className="icon-box" style={{ marginBottom: 12 }}>
					  <span style={{ fontWeight: 800 }}>{index + 1}</span>
					</div>
					<h3 style={{ margin: 0, fontSize: 22 }}>{test.title}</h3>
					<p className="text-soft" style={{ marginTop: 10 }}>{test.desc}</p>
				  </div>
				</div>
			  ))}
			</div>
		  </motion.div>
		</section>

		<section className="section" style={{ paddingTop: 0 }}>
		  <motion.div
			initial={{ opacity: 0, y: 24 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.7 }}
		  >
			<div className="section-label">03. Thông tin nhóm thực hiện</div>
			<div className="team-grid">
			  <div className="glass team-card">
				<div className="icon-box"><Users size={22} /></div>
				<h3>Tên thành viên</h3>
				<p className="text-soft">- Thành viên 1<br />- Thành viên 2<br />- Thành viên 3</p>
			  </div>
			  <div className="glass team-card">
				<div className="icon-box"><School size={22} /></div>
				<h3>Lớp / Trường</h3>
				<p className="text-soft">Lớp: [Điền lớp]<br />Trường: [Điền tên trường]</p>
			  </div>
			  <div className="glass team-card">
				<div className="icon-box"><GraduationCap size={22} /></div>
				<h3>GV hướng dẫn</h3>
				<p className="text-soft">[Điền họ tên giáo viên hướng dẫn]</p>
			  </div>
			</div>
		  </motion.div>
		</section>

		<section className="section" style={{ paddingTop: 0 }}>
		  <motion.div
			initial={{ opacity: 0, y: 24 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.7 }}
			className="glass card"
			style={{ textAlign: "center", paddingTop: 42, paddingBottom: 42 }}
		  >
			<div className="section-label">Kết luận</div>
			<h2 className="title-xl" style={{ maxWidth: 820, margin: "0 auto" }}>
			  Một dự án nhỏ, nhưng truyền tải được kiến thức an toàn cháy nổ bằng cách trực quan và hiện đại.
			</h2>
			<p className="text-soft" style={{ maxWidth: 720, margin: "18px auto 0" }}>
			  M có thể thay ảnh, video, tên nhóm và tinh chỉnh nội dung để nộp bài, thuyết trình hoặc đăng thành landing page giới thiệu sản phẩm STEM của nhóm.
			</p>
			<div style={{ marginTop: 24, display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
			  <button className="pill-button pill-primary">Xem mô hình</button>
			  <button className="pill-button pill-secondary">Xem nhóm thực hiện</button>
			</div>
		  </motion.div>
		</section>
	  </div>
	</div>
  );
}