import { PUNJAB_DISTRICTS } from "@/constants/districts";
import { StorageAdapter } from "@/lib/storage";
import type { BaseEntity } from "@/types";

export type DataValue = string | number | boolean | undefined;
export type KisaanaRecord = BaseEntity & Record<string, DataValue>;

const now = "2026-07-13T00:00:00.000Z";

function withMeta<T extends Record<string, DataValue>>(id: string, data: T): KisaanaRecord {
  return {
    id,
    createdAt: now,
    updatedAt: now,
    ...data,
  };
}

export const seedCollections: Record<string, KisaanaRecord[]> = {
  users: [
    withMeta("user-001", {
      name: "Ayesha Mahmood",
      email: "ayesha.mahmood@punjab.gov.pk",
      role: "Provincial Operations Lead",
      district: "Lahore",
      status: "active",
      lastLogin: "2026-07-12",
    }),
    withMeta("user-002", {
      name: "Hamza Rafique",
      email: "hamza.rafique@punjab.gov.pk",
      role: "District Agriculture Officer",
      district: "Multan",
      status: "active",
      lastLogin: "2026-07-11",
    }),
    withMeta("user-003", {
      name: "Sana Iftikhar",
      email: "sana.iftikhar@punjab.gov.pk",
      role: "Storage Auditor",
      district: "Bahawalpur",
      status: "pending",
      lastLogin: "2026-07-08",
    }),
  ],
  farmers: [
    withMeta("farmer-001", {
      name: "Mubashir Latif",
      fatherName: "Latif Ahmad",
      cnic: "3520218492367",
      phone: "03014627891",
      district: "Lahore",
      tehsil: "Lahore City",
      village: "Barki",
      totalLandArea: 18.5,
      primaryCrop: "wheat",
      verificationStatus: "verified",
      status: "active",
    }),
    withMeta("farmer-002", {
      name: "Rizwana Parveen",
      fatherName: "Akram Hussain",
      cnic: "3630281746293",
      phone: "03058461273",
      district: "Multan",
      tehsil: "Multan Sadar",
      village: "Bosan",
      totalLandArea: 27.25,
      primaryCrop: "wheat",
      verificationStatus: "pending",
      status: "active",
    }),
    withMeta("farmer-003", {
      name: "Qasim Nadeem",
      fatherName: "Nadeem Iqbal",
      cnic: "3120475839162",
      phone: "03027849165",
      district: "Bahawalpur",
      tehsil: "Ahmed Pur East",
      village: "Uch Sharif",
      totalLandArea: 42.75,
      primaryCrop: "wheat",
      verificationStatus: "verified",
      status: "active",
    }),
    withMeta("farmer-004", {
      name: "Nabila Aslam",
      fatherName: "Aslam Raza",
      cnic: "3310276491827",
      phone: "03091684275",
      district: "Faisalabad",
      tehsil: "Jaranwala",
      village: "Khurrianwala",
      totalLandArea: 14.3,
      primaryCrop: "wheat",
      verificationStatus: "rejected",
      status: "pending",
    }),
  ],
  lands: [
    withMeta("land-001", {
      farmerName: "Mubashir Latif",
      district: "Lahore",
      tehsil: "Lahore City",
      village: "Barki",
      khasraNumber: "LHR-2217-09",
      area: 18.5,
      landType: "irrigated",
      soilType: "loamy",
      irrigationSource: "canal",
      currentCrop: "wheat",
      verified: true,
      status: "active",
    }),
    withMeta("land-002", {
      farmerName: "Rizwana Parveen",
      district: "Multan",
      tehsil: "Multan Sadar",
      village: "Bosan",
      khasraNumber: "MLT-8142-31",
      area: 27.25,
      landType: "irrigated",
      soilType: "clay",
      irrigationSource: "tubewell",
      currentCrop: "wheat",
      verified: false,
      status: "pending",
    }),
    withMeta("land-003", {
      farmerName: "Qasim Nadeem",
      district: "Bahawalpur",
      tehsil: "Ahmed Pur East",
      village: "Uch Sharif",
      khasraNumber: "BWP-5076-18",
      area: 42.75,
      landType: "rainfed",
      soilType: "sandy",
      irrigationSource: "mixed",
      currentCrop: "wheat",
      verified: true,
      status: "active",
    }),
  ],
  harvests: [
    withMeta("harvest-001", {
      farmerName: "Mubashir Latif",
      district: "Lahore",
      cropType: "wheat",
      season: "rabi",
      year: 2026,
      cultivatedArea: 18.5,
      expectedProduction: 758,
      actualProduction: 721,
      qualityGrade: "A",
      status: "harvested",
    }),
    withMeta("harvest-002", {
      farmerName: "Rizwana Parveen",
      district: "Multan",
      cropType: "wheat",
      season: "rabi",
      year: 2026,
      cultivatedArea: 27.25,
      expectedProduction: 1064,
      actualProduction: 0,
      qualityGrade: "B",
      status: "growing",
    }),
    withMeta("harvest-003", {
      farmerName: "Qasim Nadeem",
      district: "Bahawalpur",
      cropType: "wheat",
      season: "rabi",
      year: 2026,
      cultivatedArea: 42.75,
      expectedProduction: 1496,
      actualProduction: 1389,
      qualityGrade: "B",
      status: "sold",
    }),
  ],
  procurementCenters: [
    withMeta("center-001", {
      name: "Lahore Wheat Collection Center",
      code: "PCC-LHR-07",
      district: "Lahore",
      tehsil: "Lahore City",
      totalCapacity: 92000,
      currentStock: 63120,
      operationalStatus: "open",
      totalFarmersServed: 842,
      totalWheatProcured: 63120,
      status: "active",
    }),
    withMeta("center-002", {
      name: "Multan Grain Procurement Hub",
      code: "PCC-MLT-12",
      district: "Multan",
      tehsil: "Multan Sadar",
      totalCapacity: 128000,
      currentStock: 109450,
      operationalStatus: "open",
      totalFarmersServed: 1187,
      totalWheatProcured: 109450,
      status: "active",
    }),
    withMeta("center-003", {
      name: "Bahawalpur South Center",
      code: "PCC-BWP-04",
      district: "Bahawalpur",
      tehsil: "Ahmed Pur East",
      totalCapacity: 116000,
      currentStock: 91320,
      operationalStatus: "maintenance",
      totalFarmersServed: 721,
      totalWheatProcured: 91320,
      status: "pending",
    }),
  ],
  storages: [
    withMeta("storage-001", {
      name: "Lahore Government Godown",
      code: "GOV-LHR-03",
      type: "government",
      facilityType: "godown",
      district: "Lahore",
      totalCapacity: 170000,
      currentStock: 121700,
      utilizationPercentage: 71.6,
      condition: "good",
      status: "active",
    }),
    withMeta("storage-002", {
      name: "Multan Private Warehouse Cluster",
      code: "PVT-MLT-09",
      type: "private",
      facilityType: "warehouse",
      district: "Multan",
      totalCapacity: 210000,
      currentStock: 184600,
      utilizationPercentage: 87.9,
      condition: "fair",
      status: "active",
    }),
    withMeta("storage-003", {
      name: "Bahawalpur Silo Reserve",
      code: "GOV-BWP-02",
      type: "government",
      facilityType: "silo",
      district: "Bahawalpur",
      totalCapacity: 156000,
      currentStock: 118900,
      utilizationPercentage: 76.2,
      condition: "excellent",
      status: "active",
    }),
  ],
  alerts: [
    withMeta("alert-001", {
      title: "Storage mismatch in Multan hub",
      category: "storage_mismatch",
      severity: "high",
      status: "investigating",
      district: "Multan",
      relatedEntityName: "Multan Private Warehouse Cluster",
      description: "Current stock reported by the facility differs from procurement movement records and needs officer review.",
    }),
    withMeta("alert-002", {
      title: "Possible hoarding cluster reported",
      category: "hoarding",
      severity: "critical",
      status: "new",
      district: "Bahawalpur",
      relatedEntityName: "Uch Sharif procurement belt",
      description: "Repeated private storage movement has been flagged for possible hoarding investigation.",
    }),
    withMeta("alert-003", {
      title: "Rainfall variance may affect late harvest",
      category: "weather",
      severity: "medium",
      status: "acknowledged",
      district: "Faisalabad",
      relatedEntityName: "Jaranwala tehsil",
      description: "Rainfall variance may affect late harvest timing and district yield estimates.",
    }),
  ],
  notifications: [
    withMeta("notif-001", {
      title: "Procurement sync completed",
      message: "312 centers submitted daily stock movement.",
      type: "success",
      read: false,
      link: "/procurement",
    }),
    withMeta("notif-002", {
      title: "Storage audit required",
      message: "Multan utilization crossed the review threshold.",
      type: "warning",
      read: false,
      link: "/storage",
    }),
  ],
  reports: [
    withMeta("report-001", {
      title: "District Wheat Production Summary",
      type: "production",
      district: "Punjab",
      period: "Rabi 2026",
      generatedBy: "Ayesha Mahmood",
      status: "ready",
    }),
    withMeta("report-002", {
      title: "Private Storage Utilization",
      type: "storage",
      district: "Multan",
      period: "July 2026",
      generatedBy: "Sana Iftikhar",
      status: "draft",
    }),
  ],
  settings: [
    withMeta("setting-001", {
      name: "Language",
      value: "English",
      category: "preferences",
      status: "active",
    }),
    withMeta("setting-002", {
      name: "Weight unit",
      value: "Maunds",
      category: "units",
      status: "active",
    }),
  ],
  helpArticles: [
    withMeta("help-001", {
      title: "Working with module tables",
      category: "modules",
      audience: "officers",
      status: "ready",
    }),
    withMeta("help-002", {
      title: "HCI evaluation notes",
      category: "hci",
      audience: "evaluators",
      status: "ready",
    }),
    withMeta("help-003", {
      title: "LocalStorage and backend replacement",
      category: "data",
      audience: "administrators",
      status: "ready",
    }),
  ],
  auth: [
    withMeta("auth-001", {
      email: "ayesha.mahmood@punjab.gov.pk",
      role: "Provincial Operations Lead",
      status: "authenticated",
    }),
  ],
};

export function seedKisaanaData() {
  if (StorageAdapter.isSeeded()) return;

  Object.entries(seedCollections).forEach(([collection, items]) => {
    StorageAdapter.saveAll(collection, items);
  });

  StorageAdapter.saveAll("districts", PUNJAB_DISTRICTS);
  StorageAdapter.saveAll(
    "tehsils",
    PUNJAB_DISTRICTS.flatMap((district) => district.tehsils)
  );
  StorageAdapter.saveAll(
    "villages",
    PUNJAB_DISTRICTS.flatMap((district) =>
      district.tehsils.flatMap((tehsil) =>
        tehsil.unionCouncils.map((uc) =>
          withMeta(uc.id, {
            name: uc.name,
            code: uc.code,
            district: district.name,
            tehsil: tehsil.name,
          })
        )
      )
    )
  );

  StorageAdapter.markSeeded();
}
