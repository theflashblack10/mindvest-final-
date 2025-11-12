import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Brain, Sparkles, ArrowRight, Target, TrendingUp, Shield, Zap, Play } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import UpsellModal from "../components/monetizacao/UpsellModal.jsx";
import SocialProofBanner from "../components/ui/SocialProofBanner.jsx";
import { createPageUrl } from "../utils/createPageUrl";

export default function Inicio() {
  const navigate = useNavigate();
  const [showUpsell, setShowUpsell] = useState(false);
  const hasCompletedQuiz = localStorage.getItem('investorProfile');

  useEffect(() => { if (window.gtag) window.gtag('event', 'page_view', { page_title: 'Home' }); }, []);

  const startJourney = () => {
    if (!hasCompletedQuiz) navigate(createPageUrl('Quiz'));
    else navigate(createPageUrl('Calculadora'));
  };

  return (
    <div className="px-4 py-6 space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative gradient-primary rounded-3xl p-8 text-white overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6" />
            <span className="text-sm font-bold tracking-wide">BEM-VINDO AO MYDIVEST</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black mb-4 leading-tight">O futuro financeiro começa na sua mentalidade</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl leading-relaxed">Descubra quem você é como investidor e monte seu plano inteligente para 2025. <strong className="text-white"> Você vai sair daqui com um plano, não com dúvidas.</strong></p>

          <Button onClick={startJourney} size="lg" className="bg-white text-[#0D47A1] hover:bg-blue-50 text-lg font-bold h-14 px-8 shadow-xl">
            <Play className="w-5 h-5 mr-2" /> Começar Quiz Gratuito <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </motion.div>

      <div className="flex justify-center"><SocialProofBanner /></div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="border-none shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-blue-50 to-white h-full p-6">
          <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-4 shadow-lg"><Target className="w-7 h-7 text-white" /></div>
          <h3 className="text-lg font-bold">Perfil Personalizado</h3>
          <p className="text-sm text-gray-600">Quiz inteligente que revela seu perfil de investidor em 5 minutos</p>
        </div>
        <div className="border-none shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-emerald-50 to-white h-full p-6">
          <div className="w-14 h-14 rounded-2xl gradient-accent flex items-center justify-center mb-4 shadow-lg"><TrendingUp className="w-7 h-7 text-white" /></div>
          <h3 className="text-lg font-bold">Estratégias Comprovadas</h3>
          <p className="text-sm text-gray-600">Métodos usados pelos maiores especialistas do mercado</p>
        </div>
        <div className="border-none shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-amber-50 to-white h-full p-6">
          <div className="w-14 h-14 rounded-2xl gradient-premium flex items-center justify-center mb-4 shadow-lg"><Zap className="w-7 h-7 text-gray-800" /></div>
          <h3 className="text-lg font-bold">Ação Imediata</h3>
          <p className="text-sm text-gray-600">Plano prático para você começar a investir hoje mesmo</p>
        </div>
      </div>

      <UpsellModal isOpen={showUpsell} onClose={() => setShowUpsell(false)} />
    </div>
  );
}
