import { FormFieldApi } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Text, TextInput, TextInputProps, View } from "react-native";

interface InputFieldProps<TValue = string> extends TextInputProps {
  field: FormFieldApi<TValue>;
  label: string;
}

const InputField = <TValue = string,>(props: InputFieldProps<TValue>) => {
  const {
    field,
    label,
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
      <View className="gap-2">
        <TextInput
          value={field.state.value as string}
          onChangeText={(text) => field.handleChange(text as TValue)}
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
        {field.state.meta.errors.length > 0 && (
          <Text className="text-red-600">
            {field.state.meta.errors.map((e) => e?.message).join(", ")}
          </Text>
        )}
      </View>
    </View>
  );
};

export default InputField;
