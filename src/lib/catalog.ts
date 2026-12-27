import {
  Armchair,
  BarChart3,
  Briefcase,
  Building2,
  Car,
  Fish,
  GraduationCap,
  HandHeart,
  Home,
  LayoutGrid,
  Palmtree,
  PawPrint,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  Sprout,
  Tractor,
  Truck,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';

export interface Category {
  id: string;
  name: string;
  short: string;
  icon: LucideIcon;
}

export const CATEGORIES: Category[] = [
  { id: 'imoveis', name: 'Imóveis e Terrenos', short: 'Imóveis', icon: Home },
  { id: 'veiculos', name: 'Automóveis, Motorizadas e Transportes', short: 'Veículos', icon: Car },
  { id: 'tecnologia', name: 'Telemóveis, Informática e Tecnologia', short: 'Tecnologia', icon: Smartphone },
  { id: 'casa', name: 'Eletrodomésticos e Mobiliário', short: 'Casa e Mobiliário', icon: Armchair },
  { id: 'moda', name: 'Moda, Roupa, Calçado e Acessórios', short: 'Moda', icon: Shirt },
  { id: 'agricultura', name: 'Agricultura, Sementes e Produtos Agrícolas', short: 'Agricultura', icon: Sprout },
  { id: 'maquinas-agricolas', name: 'Máquinas Agrícolas e Equipamentos', short: 'Máquinas Agrícolas', icon: Tractor },
  { id: 'pecuaria', name: 'Pecuária, Animais, Rações e Criação', short: 'Pecuária', icon: PawPrint },
  { id: 'pesca', name: 'Pesca, Aquicultura e Produtos do Mar', short: 'Pesca', icon: Fish },
  { id: 'alimentacao', name: 'Alimentação, Bebidas e Comércio Alimentar', short: 'Alimentação', icon: ShoppingBasket },
  { id: 'construcao', name: 'Construção Civil e Materiais de Construção', short: 'Construção', icon: Building2 },
  { id: 'ferramentas', name: 'Ferramentas e Equipamentos Industriais', short: 'Ferramentas', icon: Wrench },
  { id: 'emprego', name: 'Emprego e Recrutamento', short: 'Emprego', icon: Briefcase },
  { id: 'servicos', name: 'Serviços Profissionais e Empresariais', short: 'Serviços', icon: BarChart3 },
  { id: 'transporte', name: 'Transporte, Logística e Distribuição', short: 'Transporte e Logística', icon: Truck },
  { id: 'saude-educacao', name: 'Saúde, Educação e Formação', short: 'Saúde e Educação', icon: GraduationCap },
  { id: 'beleza', name: 'Beleza, Higiene e Cuidados Pessoais', short: 'Beleza', icon: Sparkles },
  { id: 'turismo', name: 'Turismo, Hotelaria e Restauração', short: 'Turismo e Hotelaria', icon: Palmtree },
  { id: 'energia', name: 'Energia, Mineração e Recursos Naturais', short: 'Energia e Mineração', icon: Zap },
  { id: 'artesanato', name: 'Artesanato, Produção Nacional e Oportunidades', short: 'Artesanato e Negócios', icon: HandHeart },
  { id: 'outras', name: 'Outras Categorias e Subcategorias', short: 'Outras', icon: LayoutGrid },
];

export function getCategory(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export const LISTING_TYPE_LABELS: Record<string, string> = {
  produto: 'Produto',
  servico: 'Serviço',
  vaga: 'Vaga de emprego',
  negocio: 'Oportunidade de negócio',
};

export interface ProvinceInfo {
  name: string;
  municipalities: string[];
}

export const PROVINCES: ProvinceInfo[] = [
  { name: 'Luanda', municipalities: ['Luanda', 'Belas', 'Talatona', 'Quilamba Quiaxi', 'Viana', 'Cacuaco', 'Cazenga'] },
  { name: 'Bengo', municipalities: ['Caxito', 'Dande', 'Pango Aluquém'] },
  { name: 'Benguela', municipalities: ['Benguela', 'Lobito', 'Catumbela', 'Baía Farta', 'Bocoio', 'Chongorói'] },
  { name: 'Bié', municipalities: ['Kuito', 'Andulo', 'Camacupa'] },
  { name: 'Cabinda', municipalities: ['Cabinda', 'Buco-Zau', 'Belize', 'Cacongo'] },
  { name: 'Cuando', municipalities: ['Mavinga', 'Rivungo', 'Luchazes'] },
  { name: 'Cubango', municipalities: ['Menongue', 'Cuito Cuanavale', 'Nancova'] },
  { name: 'Cuanza Norte', municipalities: ["N'dalatando", 'Golungo Alto', 'Cambambe'] },
  { name: 'Cuanza Sul', municipalities: ['Sumbe', 'Porto Amboim', 'Quibala', 'Mussende'] },
  { name: 'Cunene', municipalities: ['Ondjiva', 'Namacunde', 'Cuanhama'] },
  { name: 'Huambo', municipalities: ['Huambo', 'Caála', 'Ukuma', 'Tchindjenje'] },
  { name: 'Huíla', municipalities: ['Lubango', 'Matala', 'Quipungo', 'Caconda', 'Humpata'] },
  { name: 'Ícolo e Bengo', municipalities: ['Catete', 'Bom Jesus', 'Calomboloca', 'Kamicolo'] },
  { name: 'Lunda Norte', municipalities: ['Dundo', 'Lucapa', 'Cafunfo', 'Cuango'] },
  { name: 'Lunda Sul', municipalities: ['Saurimo', 'Dala', 'Muconda'] },
  { name: 'Malanje', municipalities: ['Malanje', 'Calandula', 'Cacuso'] },
  { name: 'Moxico', municipalities: ['Luena', 'Luau', 'Bundas'] },
  { name: 'Moxico Leste', municipalities: ['Luacano', 'Lumeje', 'Cazombo'] },
  { name: 'Namibe', municipalities: ['Moçâmedes', 'Bibala', 'Virei'] },
  { name: 'Uíge', municipalities: ['Uíge', 'Negage', 'Zombo', 'Quimbele'] },
  { name: 'Zaire', municipalities: ['Mbanza Congo', 'Soyo', "N'zeto", 'Tomboco'] },
];

export function municipalitiesOf(province: string): string[] {
  return PROVINCES.find((p) => p.name === province)?.municipalities ?? [];
}
