import { FC, useEffect, useState } from "react";
import { View, TextInput, StyleSheet, Image, Text, Modal, ScrollView, TouchableOpacity, Pressable } from "react-native";
import { MultiSelect } from 'react-native-element-dropdown';
import { useAppDispatch, useAppSelector } from "../store/store";
import { setSearchString, fullFilterExercises, setDesiredPlace, setDesiredMuscles, setDesiredDifficultyStart, setDesiredDifficultyEnd, setDesiredOnMassStart, setDesiredOnMassEnd, setDesiredEnduranceStart, setDesiredEnduranceEnd } from "../store/search.reducer";
import Radio from "../components/Radio"

import search_img from "../assets/icons/search.png"
import { FiltersIcon } from "../assets/icons/filters";
import { SortIcon } from "../assets/icons/sort";
import { Muscles, workouts } from "../objects/exercise";

const SearchExercises: FC = () => {
    const [showFilters, setShowFilter] = useState<boolean>(false)

    const dispatch = useAppDispatch()
    const {
        search_string,
        desired_place,
        desired_muscles,
        desired_difficulty_start,
        desired_difficulty_end,
        desired_onMass_start,
        desired_onMass_end,
        desired_endurance_start,
        desired_endurance_end 
        } = useAppSelector(state => state.search)

    const musclesData = Array.from(
        new Set(workouts.flatMap(w => w.groupMuscles))
        ).map(m => ({
        label: m,
        value: m
    }));


    useEffect(() => {
        dispatch(fullFilterExercises())
    }, [
        search_string, desired_place, desired_muscles,
        desired_difficulty_start, desired_difficulty_end, desired_onMass_start,
        desired_onMass_end, desired_endurance_start, desired_endurance_end
    ])

    return (
        <View>
            <View style={styles.search_container}>
                <TextInput style={styles.search_input} value={search_string} onChangeText={(text) => dispatch(setSearchString(text))} placeholder="Найти упражнение из списка..."/>
                <Image style={styles.search_icon} source={search_img}/>
            </View>
            <View style={{ flexDirection: 'row', gap: 5, justifyContent: 'space-between' }}>
                <Pressable onPress={() => setShowFilter(prev => !prev)} style={[styles.row_container, { alignItems: 'center' }]}>
                    <Text style={{ fontSize: 20 }}>Фильтры</Text>
                    <FiltersIcon size={30}/>
                </Pressable>
                <Pressable style={[styles.row_container, { alignItems: 'center' }]}>
                    <Text style={{ fontSize: 20 }}>Сортировка</Text>
                    <SortIcon size={30}/>
                </Pressable>
            </View>
        <Modal
         visible={showFilters}
         animationType="fade"
         onRequestClose={() => setShowFilter(false)}
        >
            <View style={modal_styles.overlay}>
            <ScrollView style={modal_styles.modalBox}>
                <View>
                    <Text style={styles.filter_text}>Место:</Text>
                    <Radio selected={desired_place === null} onPress={() => dispatch(setDesiredPlace(null))} label="Независимо от места"/>
                    <Radio selected={desired_place === 'зал'} onPress={() => dispatch(setDesiredPlace('зал'))} label="Зал"/>
                    <Radio selected={desired_place === 'улица и зал'} onPress={() => dispatch(setDesiredPlace('улица и зал'))} label="Улица и зал"/>
                </View>
                <View>
                    <Text style={styles.filter_text}>Нужные мышцы:</Text>
                    <MultiSelect
                        style={{ height: 30 }}
                        placeholder="Выберите нужные мышцы"
                        data={musclesData}
                        labelField="label"
                        valueField="value"
                        value={desired_muscles}
                        onChange={(values) => dispatch(setDesiredMuscles(values as Muscles[]))}
                        selectedStyle={styles.selectedItem} 
                        itemContainerStyle={styles.itemContainer}
                        itemTextStyle={styles.itemText}
                        activeColor="rgb(131, 5, 31)"
                    />
                </View>
                <View style={styles.scale_container}>
                    <Text style={styles.filter_text}>По сложности:</Text>
                    <ScaleInputs
                     valueStart={desired_difficulty_start}
                     onChangeTextStart={(text) => dispatch(setDesiredDifficultyStart(text))}
                     valueEnd={desired_difficulty_end}
                     onChangeTextEnd={(text) => dispatch(setDesiredDifficultyEnd(text))}
                     />
                </View>
                <View style={styles.scale_container}>
                    <Text style={styles.filter_text}>Мышечная масса:</Text>
                    <ScaleInputs
                     valueStart={desired_onMass_start}
                     onChangeTextStart={(text) => dispatch(setDesiredOnMassStart(text))}
                     valueEnd={desired_onMass_end}
                     onChangeTextEnd={(text) => dispatch(setDesiredOnMassEnd(text))}
                     />
                </View>
                <View style={styles.scale_container}>
                    <Text style={styles.filter_text}>Выносливость:</Text>
                    <ScaleInputs
                     valueStart={desired_endurance_start}
                     onChangeTextStart={(text) => dispatch(setDesiredEnduranceStart(text))}
                     valueEnd={desired_endurance_end}
                     onChangeTextEnd={(text) => dispatch(setDesiredEnduranceEnd(text))}
                     />
                </View>
                <TouchableOpacity style={styles.button} onPress={() => setShowFilter(false)}>
                    <Text style={styles.button_text}>Применить</Text> 
                </TouchableOpacity>
            </ScrollView>
            </View>
            </Modal>
        </View>
    )
}

export default SearchExercises

interface ScaleInputsProps {
    onChangeTextStart: (text: string) => void,
    valueStart: number | undefined,

    valueEnd: number | undefined,
    onChangeTextEnd: (text: string) => void
}

const ScaleInputs: FC<ScaleInputsProps> = ({ onChangeTextStart, valueStart, onChangeTextEnd, valueEnd }) => {
    return (
        <>
            <TextInput keyboardType="numeric" onChangeText={(text) => onChangeTextStart(text)} style={styles.scale_inputs} value={valueStart ? String(valueStart) : ''} placeholder="от"/>
            <TextInput keyboardType="numeric" onChangeText={(text) => onChangeTextEnd(text)} style={styles.scale_inputs} value={valueEnd ? String(valueEnd) : ''} placeholder="до"/>
        </>
    )
}

const styles = StyleSheet.create({
    search_container: {
      justifyContent: 'center',
      marginBottom: 10
    },
    search_input: {
        padding: 10,
        fontSize: 24,
        borderTopWidth: 1,
        borderBottomWidth: 1,
    },
    search_icon: {
        position: 'absolute',
        width: 40,
        height: 45,
        right: 35
    },
    filter_text: {
        fontSize: 20,
        fontWeight: 600,   
    },
    button: {
        width: '100%',
        alignItems: 'center',
        padding: 10,
        backgroundColor: 'rgb(131, 5, 31)',
        borderWidth: 1,
        borderRadius: 20,
        marginBottom: 5,     
    },
    button_text: {
        color: 'white',
        fontSize: 20
    },
    itemContainer: {
    paddingVertical: 5,
    paddingHorizontal: 10,
  },

  itemText: {
    fontSize: 18,
    color: '#333',
  },

  selectedItem: {
    backgroundColor: 'rgba(131, 5, 31, 0.15)',
    borderRadius: 8,
  },
  scale_container: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center'
  },
  scale_inputs: {
    width: 50,
    height: 50
  },
  row_container: {
    flexDirection: 'row',
    gap: 5
  }
})

const modal_styles = StyleSheet.create({
  overlay: {
    zIndex: 0,
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalBox: {
    zIndex: 1,
    width: '95%',          
    height: 200,        
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
});