import numpy as np
import matplotlib.pyplot as plt

# -----------------------------
# Helper functions
# -----------------------------

def get_float(prompt):
    return float(input(prompt))


# -----------------------------
# User Inputs
# -----------------------------

print("\n--- Enter Ecological Parameters ---")
S_i = get_float("Species importance S_i: ")
W_i = get_float("Distance to waterhole W_i: ")
R_i = get_float("Distance to road R_i: ")
B_i = get_float("Distance to boundary B_i: ")
lam = get_float("Decay constant λ (e.g., 0.15): ")

print("\n--- Enter Resource Parameters ---")
num_resources = int(get_float("Number of resource types M: "))

E_k = []
C_k = []
A_i_k = []

for k in range(num_resources):
    print(f"\nResource {k+1}:")
    E_k.append(get_float("  Effectiveness E_k: "))
    C_k.append(get_float("  Cost per unit C_k: "))
    A_i_k.append(get_float("  Allocation A_i_k: "))

E_k = np.array(E_k)
C_k = np.array(C_k)
A_i_k = np.array(A_i_k)

cost = np.linspace(10, 100, 50)


decay_term = np.exp(-lam * W_i)

access_term = 1 + (1/W_i) + (1/R_i) + (1/B_i)

resource_term = 1 + np.sum((E_k / C_k) * A_i_k)

pi_t = cost * S_i * decay_term * access_term * resource_term

plt.figure(figsize=(10, 6))
plt.plot(cost, pi_t, linewidth=2, color='darkred')

plt.title("Protection Index vs Cost (Trend Curve)")
plt.xlabel("Cost")
plt.ylabel("Protection Index π")
plt.grid(True)

plt.show()