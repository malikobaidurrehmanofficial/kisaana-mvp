export interface Province {
  name: string;
  code: string;
}

export interface District {
  id: string;
  name: string;
  code: string;
  province: string;
  tehsils: Tehsil[];
}

export interface Tehsil {
  id: string;
  name: string;
  code: string;
  districtId: string;
  unionCouncils: UnionCouncil[];
}

export interface UnionCouncil {
  id: string;
  name: string;
  code: string;
  tehsilId: string;
  districtId: string;
}

export interface LocationFilter {
  district?: string;
  tehsil?: string;
  unionCouncil?: string;
}
