import { cn } from "@/lib/utils";
import { Text, TextInput, TextInputProps, View } from "react-native";

interface InputFieldProps extends TextInputProps {
  label: string;
  onSetValue: React.Dispatch<React.SetStateAction<string>>;
}

const InputField = (props: InputFieldProps) => {
  const {
    label,
    value,
    onSetValue,
    multiline,
    maxLength,
    numberOfLines,
    className,
    textAlignVertical,
    keyboardType,
    inputMode,
    autoCapitalize,
    textContentType,
  } = props;

  return (
    <View className="gap-4">
      <Text className="text-2xl">{label}</Text>
      <TextInput
        value={value}
        onChangeText={onSetValue}
        placeholder={label}
        keyboardType={keyboardType}
        inputMode={inputMode}
        multiline={multiline}
        autoCapitalize={autoCapitalize}
        maxLength={maxLength}
        numberOfLines={numberOfLines}
        textAlignVertical={textAlignVertical}
        textContentType={textContentType}
        className={cn(
          "rounded-xl p-2.5 border border-gray-500 text-xl placeholder:text-gray-400",
          className,
        )}
      />
    </View>
  );
};

export default InputField;
