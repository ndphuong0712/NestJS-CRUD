export type GuardType = 'accessToken'
export type ConditionGuardType = 'and' | 'or'
export type AppGuardMetaDataType = { guardTypes: GuardType[]; options: { condition: ConditionGuardType } }
