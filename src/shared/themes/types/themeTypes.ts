type ColorType = {
  default: string;
  primary: string;
  secondary: string;
  success: string;
  warning: string;
  error: string;
  disabled: string;
  black: string;
  white: string;
  link: string;
};

export type SizeType = {
  xxs: string;
  xs: string;
  s: string;
  m: string;
  l: string;
  xl: string;
  xxl: string;
};

export type FontSizeType = SizeType;
export type BorderRadiusType = SizeType;

export type BoxShadowType = {
  top: string;
  medium: string;
  bottom: string;
  rightBottom: string;
  center: string;
};

export type BorderType = {
  default: string;
  success: string;
  warning: string;
  error: string;
};

// TODO проверить
type ControlItemType = Partial<{
  primary: string;
  secondary: string;
  ghost: string;
  link: string;
  hover: string;
  active: string;
  focus: string;
  disabled: string;
  success: string;
  warning: string;
  error: string;
}> & { default: string };

type ComponentControlType = {
  bg: ControlItemType;
  color: ControlItemType;
  border: ControlItemType;
};

type ControlType = Record<string, ComponentControlType>;

export interface AppThemeType {
  colors: ColorType;
  bg: ColorType;
  spaces: SizeType;
  borders: BorderType;
  fontSize: FontSizeType;
  controls: ControlType;
  borderRadius: BorderRadiusType;
  boxShadows: BoxShadowType;
}
