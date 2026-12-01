pub fn tenant_access(member_tenant: Option<u64>, resource_tenant: u64) -> bool {
    member_tenant == Some(resource_tenant)
}
