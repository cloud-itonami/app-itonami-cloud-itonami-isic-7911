import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7911 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTravelerProfile = defineObject({
  apiName: "TravelerProfile",
  displayName: "Traveler Profile",
  pluralDisplayName: "Traveler Profiles",
  description: "Registered traveler identity and preference record used to scope booking authority and consumer-protection eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    identityVerified: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objItineraryRecord = defineObject({
  apiName: "ItineraryRecord",
  displayName: "Itinerary Record",
  pluralDisplayName: "Itinerary Records",
  description: "Robotics-assisted itinerary preparation artifact containing flight, accommodation, and transfer segments staged for booking confirmation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originCode: str(),
    destinationCode: str(),
    segmentCount: int(),
    stagedAt: ts(),
    roboticsAssisted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFareSettlementProposal = defineObject({
  apiName: "FareSettlementProposal",
  displayName: "Fare Settlement Proposal",
  pluralDisplayName: "Fare Settlement Proposals",
  description: "Coordinate-vendor settlement proposal carrying an estimated amount that is recomputed independently of the advisor's stated figure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    estimatedAmount: dbl(),
    vendorCode: str(),
    thresholdExceeded: bool(),
    proposedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBookingAuthorityGrant = defineObject({
  apiName: "BookingAuthorityGrant",
  displayName: "Booking Authority Grant",
  pluralDisplayName: "Booking Authority Grants",
  description: "Authorization record granting a qualified agency agent the authority to execute bookings on behalf of a traveler.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentId: str(),
    scopeLevel: str(),
    grantedAt: ts(),
    revoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsumerProtectionScope = defineObject({
  apiName: "ConsumerProtectionScope",
  displayName: "Consumer Protection Scope",
  pluralDisplayName: "Consumer Protection Scopes",
  description: "Compliance record tracking consumer-protection obligations and bonding history for a travel agency operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bondingAmount: dbl(),
    complianceStatus: str(),
    lastAuditAt: ts(),
    auditLedgerEntries: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReconciliationRecord = defineObject({
  apiName: "ReconciliationRecord",
  displayName: "Reconciliation Record",
  pluralDisplayName: "Reconciliation Records",
  description: "Booking and financial reconciliation artifact linking settlement proposals to confirmed bookings and consumer-protection outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settledAmount: dbl(),
    varianceAmount: dbl(),
    reconciledAt: ts(),
    disputed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTravelerHasItinerary = defineLink({
  apiName: "travelerHasItinerary",
  one: {
    object: objTravelerProfile,
    metadata: {
      apiName: "itineraryRecords",
      displayName: "itineraryRecords",
      pluralDisplayName: "itineraryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItineraryRecord,
    metadata: {
      apiName: "travelerProfile",
      displayName: "travelerProfile",
      pluralDisplayName: "travelerProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkItineraryHasSettlementProposal = defineLink({
  apiName: "itineraryHasSettlementProposal",
  one: {
    object: objItineraryRecord,
    metadata: {
      apiName: "settlementProposals",
      displayName: "settlementProposals",
      pluralDisplayName: "settlementProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareSettlementProposal,
    metadata: {
      apiName: "itineraryRecord",
      displayName: "itineraryRecord",
      pluralDisplayName: "itineraryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingAuthorityCoversTraveler = defineLink({
  apiName: "bookingAuthorityCoversTraveler",
  one: {
    object: objBookingAuthorityGrant,
    metadata: {
      apiName: "coveredTravelers",
      displayName: "coveredTravelers",
      pluralDisplayName: "coveredTravelers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTravelerProfile,
    metadata: {
      apiName: "authorityGrant",
      displayName: "authorityGrant",
      pluralDisplayName: "authorityGrant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementProposalReconciledBy = defineLink({
  apiName: "settlementProposalReconciledBy",
  one: {
    object: objFareSettlementProposal,
    metadata: {
      apiName: "reconciliationRecords",
      displayName: "reconciliationRecords",
      pluralDisplayName: "reconciliationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReconciliationRecord,
    metadata: {
      apiName: "settlementProposal",
      displayName: "settlementProposal",
      pluralDisplayName: "settlementProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConsumerProtectionScopeGovernsAgency = defineLink({
  apiName: "consumerProtectionScopeGovernsAgency",
  one: {
    object: objConsumerProtectionScope,
    metadata: {
      apiName: "governedGrants",
      displayName: "governedGrants",
      pluralDisplayName: "governedGrants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBookingAuthorityGrant,
    metadata: {
      apiName: "protectionScope",
      displayName: "protectionScope",
      pluralDisplayName: "protectionScope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionStageItineraryForConfirmation = defineCreateObjectAction({
  objectType: objItineraryRecord,
  apiName: "stage-itinerary-for-confirmation",
  displayName: "Stage Itinerary for Confirmation",
  description: "Marks an itinerary record as staged for booking confirmation, triggering robotics-assisted validation of segments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originCode: reqStr(),
    destinationCode: reqStr(),
    segmentCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecomputeSettlementAmount = defineCreateObjectAction({
  objectType: objFareSettlementProposal,
  apiName: "recompute-settlement-amount",
  displayName: "Recompute Settlement Amount",
  description: "Independently recomputes the estimated settlement amount from vendor data, bypassing the advisor's stated figure, and flags threshold escalation if exceeded.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    estimatedAmount: reqDbl(),
    vendorCode: reqStr(),
    thresholdExceeded: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantBookingAuthority = defineCreateObjectAction({
  objectType: objBookingAuthorityGrant,
  apiName: "grant-booking-authority",
  displayName: "Grant Booking Authority",
  description: "Creates a new booking authority grant linking a qualified agent to a traveler profile with a defined scope level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agentId: reqStr(),
    scopeLevel: reqStr(),
    grantedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteReconciliation = defineCreateObjectAction({
  objectType: objReconciliationRecord,
  apiName: "complete-reconciliation",
  displayName: "Complete Reconciliation",
  description: "Finalizes a reconciliation record by comparing the settled amount against the recomputed settlement proposal and recording any variance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settledAmount: reqDbl(),
    varianceAmount: reqDbl(),
    reconciledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceAudit = defineCreateObjectAction({
  objectType: objConsumerProtectionScope,
  apiName: "record-compliance-audit",
  displayName: "Record Compliance Audit",
  description: "Appends an audit ledger entry to the consumer protection scope and updates the compliance status accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bondingAmount: reqDbl(),
    complianceStatus: reqStr(),
    lastAuditAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
