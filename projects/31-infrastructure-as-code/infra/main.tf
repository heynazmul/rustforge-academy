terraform {
  required_version = ">= 1.6.0"
}
variable "service_name" {
  type = string
  default = "forgeops-demo"
  validation {
    condition = length(trimspace(var.service_name)) > 0
    error_message = "Service name is required."
  }
}
resource "terraform_data" "service" {
  input = var.service_name
}
output "service" {
  value = terraform_data.service.output
}
