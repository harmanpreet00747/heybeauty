import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import React from "react";
import { Controller } from "react-hook-form";
import { Colors } from "@/constants/colors";
import { set } from "zod";
import AshIcon from "./AshIcon";
import { TouchableOpacity } from "react-native-gesture-handler";

type InputProps = {
  name: string;
  title?: string;
  isRequired?: boolean;
  control: any;
  rules?: any;
  prefix?: string;
  isPassword?: boolean;
};

export type AshInputProps = TextInputProps & InputProps;

const AshInput = (props: AshInputProps) => {
  const [isFocused, setIsFocused] = React.useState(false);
  const [showText, setShowText] = React.useState(false);
  const {
    name,
    title,
    isRequired,
    control,
    rules,
    prefix,
    isPassword,
    ...allProps
  } = props;
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({
        field: { onChange, onBlur, value },
        fieldState: { error },
      }) => (
        <>
          {title && (
            <View style={{ width: "100%", marginTop: 10, marginBottom: 2 }}>
              <Text
                style={{
                  color: "#6d6c6c",
                  fontSize: 17,
                }}
              >
                {title} {isRequired && <Text style={{ color: "red" }}>*</Text>}
              </Text>
            </View>
          )}
          <View
            style={[
              styles.container,

              {
                borderColor: error
                  ? Colors.error
                  : isFocused
                  ? Colors.focus
                  : Colors.gray,
              },
            ]}
          >
            {prefix && (
              <View
                style={{
                  backgroundColor: "#f0efef",
                  height: 40,
                  padding: 10,
                  borderRadius: 3,
                  marginLeft: -5,
                }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    color: "#585858",
                    marginHorizontal: 1,
                  }}
                >
                  {props.prefix}
                </Text>
              </View>
            )}
            <TextInput
              style={[styles.input]}
              {...allProps}
              placeholderTextColor={"#a1a1a1"}
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect={false}
              importantForAutofill="no"
              onBlur={(e) => {
                setIsFocused(false);
                onBlur();
              }}
              onFocus={() => {
                setIsFocused(true);
              }}
              onChangeText={(value) => onChange(value)}
              value={value}
              secureTextEntry={isPassword && !showText}
            />
            {isPassword && (
              <View style={{ marginLeft: 0 }}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => {
                    setShowText(!showText);
                  }}
                >
                  <AshIcon
                    type="Ionicons"
                    name={showText ? "eye-off" : "eye"}
                    color={Colors.gray4}
                    size={30}
                  />
                </TouchableOpacity>
              </View>
            )}
          </View>
          {error && (
            <Text
              style={{
                color: Colors.error,
                alignSelf: "stretch",
                fontSize: 16,
              }}
            >
              {error.message}
            </Text>
          )}
        </>
      )}
    />
  );
};

export default AshInput;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    width: "100%",
    flexDirection: "row",
    borderColor: "#e8e8e8",
    borderWidth: 1,
    borderRadius: 5,
    alignItems: "center",
    paddingHorizontal: 10,
    marginVertical: 7,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    padding: 10,
  },
});
