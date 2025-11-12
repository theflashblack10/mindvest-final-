export function createPageUrl(name){
  const map = {
    Inicio: '/inicio',
    Quiz: '/quiz',
    Calculadora: '/calculadora',
    Estrategias: '/estrategias',
    AcoesFIIs: '/acoesfiis',
    GlobalCripto: '/criptoglobal',
    Preferencias: '/preferencias',
    Checklist: '/checklist',
    Pro: '/pro'
  };
  return map[name] || '/inicio';
}
export default createPageUrl;
