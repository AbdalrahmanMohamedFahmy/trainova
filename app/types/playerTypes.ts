export interface PlayerMedicalResponse {
    data:                            Data;
    message:                         string;
    statusCode:                      number;
    arriveAt:                        Date;
    responseTime:                    Date;
    valueType:                       string;
    count:                           null;
    totalCount:                      null;
    userId:                          string;
    ipAddress:                       string;
    durationOfServiceInMilliseconds: number;
}

export interface Data {
    injuries:             Injury[];
    pastInjuries:         Injury[];
    nextCheckup:          NextCheckup[];
    trainingSessions:     NextCheckup[];
    pastInjuriesCount:    number;
    trainigSessionsCount: number;
    daysMissed:           number;
    anyActive:            boolean;
    lastCheckup:          Date;
}

export interface Injury {
    bodyPart:     string;
    bartInjuries: BartInjury[];
}

export interface BartInjury {
    injuryId:           string;
    playerId:           string;
    status:             string;
    cause:              string;
    severtiyGrade:      string;
    bodyPart:           string;
    notes:              string;
    isNew:              boolean;
    happendAt:          Date;
    returnedAt:         string | null;
    expectedReturnDate: Date;
    lastUpdate:         string | null;
    id:                 string;
    createdBy:          string;
    createdAt:          Date;
}

export interface NextCheckup {
    trainingSessionName: string;
    planId:              string | null;
    accessPolicyId:      string;
    sessionType:         string;
    sessionState:        string;
    place:               string;
    happenedAt:          Date;
    lastUpdate:          string | null;
    id:                  string;
    createdBy:           string;
    createdAt:           Date;
}
