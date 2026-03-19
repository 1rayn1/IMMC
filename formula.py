'''import numpy


def weight(s,c):
    return

#threats
#x,x2 is the magnitude and severity.
P,P2 = map(int, input().split())# poaching
H,H2 = map(int, input().split()) #conflict
U,U2 = map(int, input().split())#unauthourized_entry
I,I2 = map(int, input().split())#illegal_trad
D,D2 = map(int, input().split())#animal_disturbance
A,A2 = map(int, input().split())#habitat_destruction
L,L2 = map(int, input().split())#pollution
TD,TD2 = map(int, input().split())#tourism_disturbance
RM,RM2 = map(int, input().split())#road_mortality
F,F2 = map(int, input().split())#resource_theft
C,C2 = map(int, input().split())#artificial_fires
W,W2 = map(int, input().split())#wildfires
G,G2 = map(int, input().split())#Drought
S,S2 = map(int, input().split())#Disease
V,V2 = map(int, input().split())#Flood
N,N2 = map(int, input().split())#Landslide
E,E2 = map(int, input().split())#extreme weather
O,O2 = map(int, input().split())#Tsunami/volcano
#Resources

X = int(input())#Rangers
Y = int(input())#Maintenence Teams
Z = int(input())#Emergency Response
Q = int(input())#Tourism Staff
FP = int(input())#Fence Perimeter
RN = int(input())#Road network
HW = int(input())#Waterholes
PA = int(input())#Park Area
SP = int(input())#Salt pan
J = int(input())#Drones
M = int(input())#Camera Traps
B = int(input())#Acoustic sensors
SM = int(input())#Satellite monitoring
RC = int(input())#radio collars
VF = int(input())#virtual fences
FP = int(input())#Foot patrols
VP = int(input())#Vehicle Patrols
HP = int(input())#Horse Patrols
AP = int(input())#Anti-poaching patrols
CI = int(input())#Community input
FM = int(input())#Fire management
WP = int(input())#Waterhole protection
BF = int(input())#Boundary Fencing
CP = int(input())#corridor protection
CE = int(input())#Community Engagement

threats = [P*P2, H*H2, U*U2, I*I2, D*D2, A*A2, L*L2, TD*TD2, RM*RM2, F*F2, C*C2, W*W2, G*G2, S*S2, V*V2, N*N2, E*E2, O*O2]
resources = [X, Y, Z, Q, FP, RN, HW, PA, SP, J, M, B, SM, RC, VF, FP, VP, HP, AP, CI, FM, WP, BF, CP, CE]
threat_sum = 0
resource_sum = 0
for i in range(len(threats)):
    threat_sum += threats[i]

for j in range(len(resources)):
    resource_sum += resources[j]

def protection_index(s, c, resource_sum, threat_sum):
    return weight(s,c) * resource_sum / threat_sum'''

coordinates = [[-9.29,-0.96],[-8.93,-1.02],[-9.54,-1.35],[-9.44,-1.54],[-8.85,-1.87],
               [-8.6,-1.61],[-7.69,-1.35],[-6.83,-1.47],[-8.89,-0.39],[-6.83,-0.75],[-6.85,-0.08]
               ,[-4.86,-0.21],[-4.31,-0.07],[-3.49,-0.17],[-2.75,-1.54],[-0.76,-1.25],[0.17,-1.92],
               [-2.24,-0.23],[-0.22,-0.28],[0.06,-0.74],[0.49,-0.75],[0.89,-0.23],[1.06,-0.67],[1.16,-1.64]
               ,[1.33,-2.62],[1.67,-1.24],[1.88,-1.58],[2.3,-1.15],[2.29,-1.86],[2.75,-2.12],[3.29,-2.64],
               [3.23,-1.78],[2.58,-1],[3.14,-0.71],[3.62,-0.54],[3.74,-0.65], [3.78,-0.46],[4.31,-0.6],
               [5.47,-2.64],[7.35,-2.66],[6.83,-1.63],[8,-1.52],[5.16,-0.68],[5.29,-0.52],[5.88,-0.38],
               [8.41,-0.39],[5.83,-0.19],[5.23,-0.03],[6.89,0],[-1.67,-0.05],[-2.9,-0.02],
               [-6.22,-0.01],[-7.98,0],[-8.15,0.14],[-5.58,-0.01],[-6.45,0.84],[-7.23,1.71],[-4.67,1.67],
               [-2.82,0.54],[-1.29,1.56],[0.73,1.68],[5.27,0.21],[6.72,0.06],[7.18,0.49],[7.65,0.41],
               [8.32,0.67],[8.6,0.96],[8.29,1.07],[8.43,1.19],[8.2,1.26],[8.15,1.33],[6.88,0.8],[9,1.43],[8.85,1.82],[8.27,1.93],
               [7.66,2.45],[7.33,3.3]]
print(len(coordinates))