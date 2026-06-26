import { ServiceItem } from '../models/service.model';
import { Project } from '../models/project.model';
import { ProcessStep } from '../models/process-step.model';
import { WhyItem } from '../models/why-item.model';
import { SkillGroup } from '../models/skill-group.model';

export const SERVICES: ServiceItem[] = [
  {
    icon: 'web',
    title: 'تطوير المواقع',
    description: 'مواقع سريعة وعصرية تعكس هوية مشروعك وتحوّل الزوار إلى عملاء فعليين.',
  },
  {
    icon: 'menu',
    title: 'أنظمة المنيو الرقمي',
    description: 'منيوهات رقمية أنيقة عبر QR، سهلة التحديث وتُحسّن تجربة العميل داخل المقهى أو المطعم.',
  },
  {
    icon: 'system',
    title: 'أنظمة إدارية',
    description: 'أنظمة إدارة مخصصة تنظّم عمليات مشروعك اليومية وتقلل الجهد اليدوي.',
  },
  {
    icon: 'crm',
    title: 'أنظمة CRM',
    description: 'إدارة كاملة لعلاقات العملاء، المتابعة، والمبيعات في مكان واحد.',
  },
  {
    icon: 'education',
    title: 'منصات تعليمية',
    description: 'منصات تدريب وتعليم تفاعلية لإدارة الطلاب والمحتوى والشهادات.',
  },
  {
    icon: 'design',
    title: 'تصميم UI/UX',
    description: 'تجارب استخدام مدروسة وواجهات أنيقة تترك انطباعًا مميزًا لدى المستخدم.',
  },
  {
    icon: 'consulting',
    title: 'استشارات تقنية',
    description: 'مساعدتك على اختيار الحل الرقمي الأنسب لمشروعك من البداية.',
  },
  {
    icon: 'performance',
    title: 'تحسين الأداء',
    description: 'رفع سرعة الأنظمة الحالية وتحسين تجربتها بدون إعادة بناء كاملة.',
  },
];

export const PROJECTS: Project[] = [
  {
    slug: 'digital-menu',
    title: 'نظام المنيو الرقمي',
    category: 'مقاهي ومطاعم',
    tagline: 'منيو تفاعلي عبر QR لمقهى Nuttela، ثنائي اللغة مع دعم كامل للعربية',
    icon: 'menu',
    coverFrom: '#3b2412',
    coverTo: '#0b0907',
    technologies: ['Angular', 'Tailwind CSS', 'Firebase', 'RTL/AR-EN'],
    problem: 'كان المقهى يعتمد على منيو ورقي يحتاج إعادة طباعة مع كل تغيير في الأسعار أو الأطباق، مما يكلّف وقتًا ومالًا.',
    solution: 'صممت منيو رقمي يُفتح فوريًا عبر مسح QR، مبني بالكامل على بيانات JSON يمكن تحديثها فورًا، مع دعم كامل للعربية والإنجليزية واتجاه RTL.',
    result: 'تحديث فوري للمنيو بدون أي تكلفة طباعة، وتجربة عرض أكثر احترافية تعكس هوية المقهى.',
  },
  {
    slug: 'scholarship-system',
    title: 'نظام إدارة المنح الدراسية',
    category: 'تعليم',
    tagline: 'منصة متكاملة لإدارة طلبات المنح والمتقدمين من التقديم حتى القبول',
    icon: 'education',
    coverFrom: '#2e2a14',
    coverTo: '#0b0907',
    technologies: ['Angular', '.NET', 'SQL Server', 'REST APIs'],
    problem: 'إدارة طلبات المنح كانت تتم يدويًا عبر ملفات متفرقة، مما تسبب في تأخير المراجعة وفقدان بيانات المتقدمين.',
    solution: 'بنيت نظامًا مركزيًا لتقديم الطلبات، المتابعة، والمراجعة بصلاحيات مختلفة للإدارة والمراجعين، مع تقارير وإشعارات تلقائية.',
    result: 'تقليل زمن معالجة الطلبات بشكل ملحوظ وتنظيم كامل لبيانات المتقدمين في مكان واحد.',
  },
  {
    slug: 'training-platform',
    title: 'منصة تدريب الموظفين',
    category: 'منصات تعليمية',
    tagline: 'منصة تدريب داخلية لتأهيل الموظفين الجدد ومتابعة تقدمهم',
    icon: 'education',
    coverFrom: '#3a1f12',
    coverTo: '#0b0907',
    technologies: ['Angular', 'TypeScript', 'Firebase'],
    problem: 'كانت عملية تأهيل الموظفين الجدد تعتمد على جلسات حضورية متكررة تستهلك وقت المدربين.',
    solution: 'طورت منصة تدريب تفاعلية تضم محتوى مرئي ونصي واختبارات قصيرة، مع تتبع تقدم كل متدرب بشكل فردي.',
    result: 'تقليل ساعات التدريب المباشر مع رفع جودة التأهيل وتوحيد المحتوى لجميع الموظفين الجدد.',
  },
  {
    slug: 'crm-system',
    title: 'نظام CRM',
    category: 'أنظمة CRM',
    tagline: 'نظام لإدارة العملاء والمتابعة والمبيعات لفريق مبيعات متوسط الحجم',
    icon: 'crm',
    coverFrom: '#332512',
    coverTo: '#0b0907',
    technologies: ['Angular', '.NET', 'SQL Server'],
    problem: 'كان الفريق يدوّن بيانات العملاء ومتابعاتهم على وسائل متفرقة، مما أدى لضياع فرص بيع حقيقية.',
    solution: 'صممت نظام CRM يربط بيانات العميل، تاريخ التواصل، والمتابعات في لوحة واحدة مع تنبيهات للمواعيد المهمة.',
    result: 'تحسّن ملحوظ في معدل تحويل العملاء المحتملين وانضباط أكبر في متابعات فريق المبيعات.',
  },
  {
    slug: 'ecommerce-website',
    title: 'موقع تجارة إلكترونية',
    category: 'متاجر إلكترونية',
    tagline: 'متجر إلكتروني متكامل مع سلة شراء وإدارة طلبات ومنتجات',
    icon: 'web',
    coverFrom: '#3d2a10',
    coverTo: '#0b0907',
    technologies: ['Angular', 'Tailwind CSS', 'Firebase', 'REST APIs'],
    problem: 'كان صاحب المتجر يبيع فقط عبر وسائل التواصل الاجتماعي بدون أي طريقة منظمة لعرض المنتجات أو استلام الطلبات.',
    solution: 'بنيت متجرًا إلكترونيًا كاملًا بسلة شراء، صفحات منتجات، ولوحة تحكم لإدارة الطلبات والمخزون.',
    result: 'قناة بيع رقمية مستقلة وزيادة في الطلبات مع تجربة شراء أكثر احترافية للعملاء.',
  },
  {
    slug: 'security-dashboard',
    title: 'لوحة تحليلات أمنية',
    category: 'لوحات بيانات',
    tagline: 'لوحة مراقبة وتحليل بيانات أمنية في الوقت الحقيقي',
    icon: 'system',
    coverFrom: '#26211a',
    coverTo: '#0b0907',
    technologies: ['Angular', 'TypeScript', 'REST APIs', 'Charts'],
    problem: 'كانت بيانات الأحداث الأمنية تُراجع يدويًا من سجلات متفرقة وبدون رؤية واضحة للمخاطر.',
    solution: 'صممت لوحة تحليلات تعرض الأحداث والمخاطر بصريًا في الوقت الحقيقي مع تصنيف حسب الأولوية والمصدر.',
    result: 'رؤية فورية وشاملة لحالة الأمان، وقرارات أسرع عند حدوث أي خطر محتمل.',
  },
  {
    slug: 'laptop-consultation',
    title: 'منصة استشارات أجهزة',
    category: 'منصات استشارية',
    tagline: 'منصة تساعد المستخدمين على اختيار جهاز اللابتوب المناسب لهم',
    icon: 'consulting',
    coverFrom: '#2c2410',
    coverTo: '#0b0907',
    technologies: ['Angular', 'TypeScript', 'Tailwind CSS'],
    problem: 'كان المستخدمون يجدون صعوبة في اختيار اللابتوب المناسب وسط الكثير من الخيارات المتشابهة.',
    solution: 'طورت منصة تطرح أسئلة بسيطة على المستخدم وتقترح له الأجهزة الأنسب بحسب استخدامه وميزانيته.',
    result: 'تجربة اختيار أسهل وأسرع للمستخدمين وثقة أعلى في قرار الشراء النهائي.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    icon: 'search',
    title: 'الفهم',
    description: 'نبدأ بفهم عميق لمشروعك، أهدافك، وعملائك قبل أي خط كود.',
  },
  {
    index: '02',
    icon: 'design',
    title: 'التصميم',
    description: 'تصميم واجهات أنيقة تعكس هوية مشروعك وتُسهّل تجربة المستخدم.',
  },
  {
    index: '03',
    icon: 'code',
    title: 'التطوير',
    description: 'بناء النظام بكود نظيف وقابل للتطوير باستخدام أحدث التقنيات.',
  },
  {
    index: '04',
    icon: 'rocket',
    title: 'الإطلاق',
    description: 'إطلاق المشروع مع دعم مستمر لضمان استمرار نجاحه.',
  },
];

export const WHY_ITEMS: WhyItem[] = [
  {
    icon: 'speed',
    title: 'تسليم سريع',
    description: 'احترام الوقت ومواعيد التسليم دون التأثير على الجودة.',
  },
  {
    icon: 'sparkles',
    title: 'واجهات عصرية',
    description: 'تصميم حديث يضع تجربة المستخدم في المرتبة الأولى.',
  },
  {
    icon: 'responsive',
    title: 'متجاوب بالكامل',
    description: 'تجربة سلسة على الموبايل، التابلت، والشاشات الكبيرة.',
  },
  {
    icon: 'code',
    title: 'كود نظيف',
    description: 'بنية برمجية منظمة وقابلة للتطوير على المدى الطويل.',
  },
  {
    icon: 'target',
    title: 'تركيز على نتائج مشروعك',
    description: 'كل قرار تقني يُتخذ بناءً على هدف تجاري واضح.',
  },
  {
    icon: 'support',
    title: 'دعم مستمر',
    description: 'متابعة وصيانة بعد الإطلاق لضمان استمرارية الأداء.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  { title: 'الواجهات الأمامية', items: ['Angular', 'TypeScript', 'Tailwind CSS', 'RxJS'] },
  { title: 'الخلفية والبيانات', items: ['.NET', 'SQL Server', 'REST APIs', 'Firebase'] },
  { title: 'الأدوات', items: ['Git', 'Figma'] },
  { title: 'التصميم والإبداع', items: ['UI/UX', 'Motion Design', 'Video Editing', 'Brand Identity'] },
];
