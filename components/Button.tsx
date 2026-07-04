import {  FC, ReactNode, useMemo } from "react";
import { Text, TouchableOpacity, StyleSheet, DimensionValue } from "react-native";


interface Props {
    onClick: () => void,
    children: ReactNode,
    bgColor?: string,
    textColor?: string,
    width?: DimensionValue,
    height?: DimensionValue,
    textSize?: number | undefined
}

const Button: FC<Props> = ({ onClick, children, bgColor, textColor, width, height, textSize }) => {

    const styles = useMemo(() => {
      return StyleSheet.create({
        button: {
          width: width ? width : '100%',
          alignItems: "center",
          justifyContent: 'center',
          height: height ? height : 70,
          borderColor: "black",
          borderWidth: 1,
          borderRadius: 20,
          marginBottom: 5,
          backgroundColor: bgColor ? bgColor : 'rgb(131, 5, 31)',
          zIndex: 1
        },
        button_text: {
          color: textColor ? textColor : 'white',
          fontSize: textSize ?? 20,
          textAlign: 'center',
          zIndex: 2
        },
      });
    }, [bgColor, textColor, width, height, textSize]);

    return (
        <TouchableOpacity style={styles.button} onPress={onClick}>
            <Text style={styles.button_text}>{ children }</Text>
        </TouchableOpacity>
    )
}


export default Button