import {
  AntDesign,
  Entypo,
  EvilIcons,
  Feather,
  FontAwesome,
  FontAwesome5,
  FontAwesome6,
  Foundation,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
  Octicons,
  SimpleLineIcons,
} from "@expo/vector-icons";
import { StyleProp, ViewStyle } from "react-native";

export const Icons = {
  AntDesign,
  FontAwesome,
  FontAwesome5,
  FontAwesome6,
  Ionicons,
  Feather,
  MaterialIcons,
  MaterialCommunityIcons,
  Entypo,
  SimpleLineIcons,
  Octicons,
  Foundation,
  EvilIcons,
};

export type IconType = keyof typeof Icons;
export type IconProps = {
  type: IconType;
  name: string;
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
};

const AshIcon = ({
  type,
  name,
  size = 24,
  color = "black",
  style,
}: IconProps) => {
  const Icon = Icons[type];
  return <Icon name={name} size={size} color={color} style={style} />;
};

export default AshIcon;
