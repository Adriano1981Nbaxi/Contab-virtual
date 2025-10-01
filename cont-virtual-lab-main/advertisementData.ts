// FIX: Added content for advertisementData.ts
// FIX: Corrected import path for types
import type { Advertisement } from './types';

export const advertisements: Advertisement[] = [
    {
        id: 'premium-upgrade',
        title: 'Desbloqueie todo o potencial com o Premium!',
        content: 'Aceda ao Modo Trabalho para gerir faturas, salários, funcionários e impostos. Obtenha também dicas ilimitadas do Tutor AI.',
        cta: 'Fazer Upgrade Agora',
        icon: 'star',
    },
    {
        id: 'work-mode',
        title: 'Pronto para o mundo real?',
        content: 'O Modo Trabalho transforma o laboratório numa ferramenta de gestão para a sua pequena empresa ou para praticar com dados reais.',
        cta: 'Saber Mais',
        icon: 'rocket',
    }
];