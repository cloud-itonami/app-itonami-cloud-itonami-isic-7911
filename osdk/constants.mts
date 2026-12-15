export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7911" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-791-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitytravelagencybooking" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7911" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Travel Agency Booking Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 7911 travel agency operations covering booking authority, itinerary staging, fare settlement, and consumer-protection compliance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-travel-agency-booking-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TravelerProfile": "entityId",
  "ItineraryRecord": "entityId",
  "FareSettlementProposal": "entityId",
  "BookingAuthorityGrant": "entityId",
  "ConsumerProtectionScope": "entityId",
  "ReconciliationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "stage-itinerary-for-confirmation": {
    "objectType": "ItineraryRecord",
    "primaryKey": "entityId"
  },
  "recompute-settlement-amount": {
    "objectType": "FareSettlementProposal",
    "primaryKey": "entityId"
  },
  "grant-booking-authority": {
    "objectType": "BookingAuthorityGrant",
    "primaryKey": "entityId"
  },
  "complete-reconciliation": {
    "objectType": "ReconciliationRecord",
    "primaryKey": "entityId"
  },
  "record-compliance-audit": {
    "objectType": "ConsumerProtectionScope",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
