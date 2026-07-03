import { View, Text, Pressable, StyleSheet } from 'react-native';
import { FC } from 'react';

interface Props {
    selected: boolean,
    onPress: () => void,
    label: string
}

const Radio: FC<Props> = ({ selected, onPress, label }) => (
  <Pressable style={styles.container} onPress={onPress}>
    <View style={[styles.circle, selected ? styles.circleSelected : styles.circleNoSelected]}>
      {selected && <View style={styles.innerCircle} />}
    </View>
    <Text style={styles.label}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },

  circle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },

  innerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgb(130, 0, 28)',
  },

  circleNoSelected: {
    borderWidth: 2,
    borderColor: 'rgb(174, 175, 175)',
    backgroundColor: 'rgb(174, 175, 175)',
  },

  circleSelected: {
    borderWidth: 2,
    borderColor: 'rgb(130, 0, 28)',
  },

  label: {
    fontSize: 16,
    marginLeft: 10,
  },
});

export default Radio;
