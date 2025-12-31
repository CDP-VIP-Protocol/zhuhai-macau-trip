import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { attractions, itineraryData, ticketList } from "@/lib/data";
import { ArrowRight, MapPin, Clock, Wallet, Info, Ticket, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"}`}>
        <div className="container flex items-center justify-between">
          <div className="text-2xl font-serif font-bold text-primary">湾区漫游</div>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#itinerary" className="hover:text-primary transition-colors">行程规划</a>
            <a href="#attractions" className="hover:text-primary transition-colors">景点指南</a>
            <a href="#info" className="hover:text-primary transition-colors">实用信息</a>
          </div>
          <Button variant="default" className="rounded-full px-6 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
            开始旅程
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-bg.jpg" 
            alt="Zhuhai Fisher Girl" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-background"></div>
        </div>
        
        <div className="container relative z-10 text-center text-white pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight drop-shadow-lg">
              探索珠海 & 澳门
            </h1>
            <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto mb-10 text-white/90 drop-shadow-md">
              两天一夜，漫步情侣路，穿梭历史城区，体验湾区的浪漫与繁华。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="rounded-full text-lg px-8 py-6 bg-white text-primary hover:bg-white/90 border-none shadow-xl">
                查看行程
              </Button>
              <Button size="lg" variant="outline" className="rounded-full text-lg px-8 py-6 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20">
                了解更多
              </Button>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/70">
          <Clock className="w-6 h-6" />
        </div>
      </header>

      {/* Itinerary Section */}
      <section id="itinerary" className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-background to-secondary/30 -z-10"></div>
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">两日游详细行程</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              精心规划的路线，涵盖珠海情侣路浪漫风光与澳门世界文化遗产精华。
            </p>
          </div>

          <Tabs defaultValue="day1" className="w-full max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 mb-12 p-1 bg-secondary/50 backdrop-blur-sm rounded-full">
              <TabsTrigger value="day1" className="rounded-full py-3 text-lg data-[state=active]:bg-white data-[state=active]:shadow-md transition-all">Day 1: 珠海浪漫之旅</TabsTrigger>
              <TabsTrigger value="day2" className="rounded-full py-3 text-lg data-[state=active]:bg-white data-[state=active]:shadow-md transition-all">Day 2: 澳门文化探索</TabsTrigger>
            </TabsList>
            
            {itineraryData.map((day) => (
              <TabsContent key={`day${day.day}`} value={`day${day.day}`} className="space-y-8">
                {/* Pace Indicator */}
                <div className={`flex items-start gap-3 p-4 rounded-xl mb-8 ${
                  day.pace === 'relaxed' ? 'bg-green-50 text-green-800 border border-green-100' :
                  day.pace === 'moderate' ? 'bg-blue-50 text-blue-800 border border-blue-100' :
                  'bg-orange-50 text-orange-800 border border-orange-100'
                }`}>
                  <Clock className="w-5 h-5 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-bold block mb-1">行程节奏：{day.pace === 'relaxed' ? '轻松' : day.pace === 'moderate' ? '适中' : '紧凑'}</span>
                    <p className="text-sm opacity-90">{day.paceDescription}</p>
                  </div>
                </div>

                <div className="relative border-l-2 border-primary/20 ml-4 md:ml-8 space-y-12 pb-4">
                  {day.items.map((item, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="relative pl-8 md:pl-12"
                    >
                      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-sm"></div>
                      
                      <div className="flex flex-col md:flex-row gap-6 group">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="px-3 py-1 rounded-full bg-secondary text-primary text-xs font-bold tracking-wide">
                              {item.time}
                            </span>
                            <span className={`text-xs font-medium px-2 py-0.5 rounded border ${
                              item.type === 'transport' ? 'border-blue-200 text-blue-600 bg-blue-50' :
                              item.type === 'food' ? 'border-orange-200 text-orange-600 bg-orange-50' :
                              item.type === 'hotel' ? 'border-purple-200 text-purple-600 bg-purple-50' :
                              'border-green-200 text-green-600 bg-green-50'
                            }`}>
                              {item.type === 'transport' ? '交通' : item.type === 'food' ? '美食' : item.type === 'hotel' ? '住宿' : '景点'}
                            </span>
                          </div>
                          
                          <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                          <p className="text-muted-foreground mb-4 leading-relaxed">{item.description}</p>
                          
                          {item.tips && (
                            <div className="flex items-start gap-2 mb-4 p-3 rounded-lg bg-yellow-50 text-yellow-800 text-sm border border-yellow-100">
                              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                              <span>{item.tips}</span>
                            </div>
                          )}

                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            {item.location && (
                              <div className="flex items-center gap-1.5">
                                <MapPin className="w-4 h-4 text-primary/70" />
                                <span>{item.location}</span>
                              </div>
                            )}
                            {item.cost && (
                              <div className="flex items-center gap-1.5">
                                <Wallet className="w-4 h-4 text-primary/70" />
                                <span>{item.cost}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        {item.image && (
                          <div className="w-full md:w-48 h-32 rounded-xl overflow-hidden shadow-md shrink-0 group-hover:shadow-lg transition-all duration-300">
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Attractions Section */}
      <section id="attractions" className="py-24 bg-secondary/30">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">必游景点</h2>
              <p className="text-muted-foreground max-w-lg">
                从历史古迹到现代地标，感受两座城市的独特魅力。
              </p>
            </div>
            <Button variant="outline" className="gap-2">
              查看更多 <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {attractions.map((spot, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 group bg-white/80 backdrop-blur-sm">
                  <div className="h-48 overflow-hidden relative">
                    <img src={spot.image} alt={spot.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-white text-sm font-medium flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {spot.location}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {spot.tags.map(tag => (
                        <span key={tag} className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md bg-secondary text-primary/80">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{spot.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {spot.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ticket Section */}
      <section className="py-16 bg-primary/5">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">购票清单</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              为您整理了行程中需要提前购买或现场购买的票务信息，助您出行无忧。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ticketList.map((ticket, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`h-full border-t-4 ${ticket.type === 'required' ? 'border-t-red-500' : 'border-t-blue-400'} shadow-sm hover:shadow-md transition-shadow`}>
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <div className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wider ${ticket.type === 'required' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                        {ticket.type === 'required' ? '必买' : '可选'}
                      </div>
                      <Ticket className="w-5 h-5 text-muted-foreground/50" />
                    </div>
                    <CardTitle className="text-lg font-bold">{ticket.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="flex justify-between py-2 border-b border-dashed">
                      <span className="text-muted-foreground">参考价格</span>
                      <span className="font-bold text-primary">{ticket.price}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-dashed">
                      <span className="text-muted-foreground">购买平台</span>
                      <span className="font-medium">{ticket.platform}</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-muted-foreground">建议时间</span>
                      <span className="font-medium text-orange-600">{ticket.timing}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section id="info" className="py-24 container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">实用出行贴士</h2>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center shrink-0 text-primary">
                  <Info className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">证件准备</h3>
                  <p className="text-muted-foreground">前往澳门必须携带港澳通行证及有效签注。建议提前检查签注有效期，并在通关前准备好健康申报码（如有需要）。</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center shrink-0 text-orange-600">
                  <Wallet className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">货币与支付</h3>
                  <p className="text-muted-foreground">澳门主要使用澳门币(MOP)，港币和人民币也通用。大部分商家支持支付宝和微信支付，建议准备少量现金（约500-1000 MOP）用于乘坐公交或小店消费。</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center shrink-0 text-green-600">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">最佳出行时间</h3>
                  <p className="text-muted-foreground">元旦期间气温约15-20℃，气候宜人。建议穿着轻便舒适的衣物和步行鞋。节假日通关人数较多，建议预留充足时间。</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-3xl blur-2xl opacity-50"></div>
            <Card className="relative border-none shadow-2xl bg-white/90 backdrop-blur-xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-center">预算估算 (2人)</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 rounded-xl bg-secondary/50">
                  <span className="font-medium">交通费用</span>
                  <span className="font-bold text-primary">¥320 - 580</span>
                </div>
                <div className="flex justify-between items-center p-4 rounded-xl bg-secondary/50">
                  <span className="font-medium">住宿费用 (1晚)</span>
                  <span className="font-bold text-primary">¥250 - 600</span>
                </div>
                <div className="flex justify-between items-center p-4 rounded-xl bg-secondary/50">
                  <span className="font-medium">餐饮费用</span>
                  <span className="font-bold text-primary">¥620 - 1240</span>
                </div>
                <div className="flex justify-between items-center p-4 rounded-xl bg-secondary/50">
                  <span className="font-medium">景点门票</span>
                  <span className="font-bold text-primary">¥0 - 1032</span>
                </div>
                <div className="h-px bg-border my-4"></div>
                <div className="flex justify-between items-center text-lg">
                  <span className="font-bold">总计预估</span>
                  <span className="font-bold text-2xl text-primary">¥1,350 - 3,500</span>
                </div>
                <p className="text-xs text-center text-muted-foreground mt-4">
                  *费用仅供参考，实际花费取决于具体消费习惯
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container text-center">
          <h2 className="text-2xl font-serif font-bold mb-6">准备好出发了吗？</h2>
          <p className="mb-8 opacity-80 max-w-lg mx-auto">
            保存这份行程，开启您的湾区浪漫之旅。祝您旅途愉快！
          </p>
          <div className="flex justify-center gap-4">
            <Button variant="secondary" className="rounded-full">
              下载行程单
            </Button>
            <Button variant="outline" className="rounded-full bg-transparent border-white/30 text-white hover:bg-white/10">
              分享给朋友
            </Button>
          </div>
          <div className="mt-12 pt-8 border-t border-white/10 text-sm opacity-60">
            © 2026 湾区漫游指南. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
