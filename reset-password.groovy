import jenkins.model.Jenkins
import hudson.security.HudsonPrivateSecurityRealm

def jenkins = Jenkins.get()
def realm = jenkins.getSecurityRealm()

if (realm instanceof HudsonPrivateSecurityRealm) {
    realm.createAccount("recovery-admin", System.getenv("JENKINS_RECOVERY_PASSWORD"))
    jenkins.save()
}
