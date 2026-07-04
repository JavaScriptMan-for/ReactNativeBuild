import { IAuthData } from "./auth_data.type"
import { Muscles, Place, ImageKey, Options } from "../objects/exercise"


type Exercise = {
    name: string,
    id: number,
    image: ImageKey,
    place: Place,
    groupMuscles: Muscles[],
    difficulty: number,
    effectiveness: Options
}

export interface AuthStateType {
    isAuth: boolean | null,
    email: string | null,
    image_base64: string | null
}
export interface AppStateType {
    finalNumber: number | null,
    auth_data: IAuthData | null,
    isOnline: boolean | null
}
export interface SearchStateType {
    search_string: string,
    desired_muscles: Muscles[] | null,
    desired_place: Place | null,
    desired_difficulty_start: number | undefined,
    desired_difficulty_end: number | undefined,

    desired_onMass_start: number | undefined,
    desired_onMass_end: number | undefined,
    desired_endurance_start: number | undefined,
    desired_endurance_end: number | undefined,

    filtered_workouts: Exercise[]
}