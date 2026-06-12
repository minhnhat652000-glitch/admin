export type User = {
  id?: number,
  created_at?: string,
  deleted_at?: string,
  email?: string,
  first_name?: string,
  is_activated?: string,
  last_name?: string,
  phone?: number | string
  role?: string,
}

export type Props = {
  label?: string,
  className?: string,
  card?: Cards[]
  rows?: TableItem[]
  handleSubmit?: () => void,
  loading?: boolean
  idButton?: string
  section?: Section;
  index?: number;
  newSet?: boolean
  data?: any
};
export type Cards = {
  id?: number | string,
  name?: string,
  label?: string,
  slug?: string,
  level?: number,
  reason?: string,
  result?: string,
  suggestions_improvement?: string,
  total_core?: number
  question_maturity?: Cards[]
  assessment_capacity?: string,
  core?: number,
  priority?: string,
  suggestion?: string
  response?: Cards
}
export type ItemBC = {
  href?: string,
  title: string
}
export type Breadcrumbs = {
  label?: string,
  labelType1?: string,
  labelType2?: string,
  title?: string,
  type?: string | number,
  className?: string,
  pathname?: string,
  pathname2?: string,
  link?: any
  checkButton?: boolean
  collapsed?: boolean
  onCollapsedChange?: (value: boolean) => void;
  item?: ItemBC[]
}
export type TabName = {
  title?: string,
  label?: string,
  subMenu?: boolean
}
export type File = {
  uid?: number
  name?: string,
  size?: number | string,
  type?: string
}
export type TableItem = {
  id?: string | number
  key?: string;
  name?: string;
  age?: number;
  address?: string;
  tags?: string[];
  username?: string;
  status?: string;
  role?: string;
  date?: string;
  email?: string;
  descirb?: string;
  position?: string;
  first_name?: string;
  last_name?: string;
  is_activated?: string
}
export type Documents = {
  content?: string,
  created_at?: string,
  file_name?: string,
  file_path?: string,
  id?: number,
  size?: number,
  status?: boolean,
  tags?: string[]
  pathds?: string
}

export type DataHealthCheck = {
  brand_framework?: string,
  list?: Documents[],
  status?: boolean
}

export type BrandFramework = {
  category?: string,
  id?: number,
  response?: any,
}

export type BrandManurity = {
  category?: string,
  id?: number,
  response?: Cards,
}

export type UploadDocuments = {
  evaluation_result?: UploadDocuments,
  completion_percentage?: number,
  overall_message?: string,
  suggestions?: UploadDocuments,
  items?: UploadDocuments[],
  description?: string,
  expected_benefit?: string,
  priority?: string,
  priority_level?: string,
  total_items?: number,
  weaknesses?: UploadDocuments,
  impact?: string,
  related_section?: string,
  type?: string,
  status?: string | boolean
}


export interface SectionItem {
  label: string;
  value: any;
}

export interface Section {
  key: string;
  title: string;
  confidence: number;
  items: SectionItem[];
  source: string;
}
