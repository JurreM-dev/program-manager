namespace QuantumLab {
    import Std.Math.*;

    operation teleportation(): Result {
        use (q0, q1, q2) = (Qubit(), Qubit(), Qubit());

        Ry(PI() / 4.0, q0);
        Rx(PI() / 3.0, q0);

        H(q1);

        CNOT(q1, q2);

        CNOT(q0, q1);
        H(q0);

        let m0 = M(q0);
        let m1 = M(q1);

        if(m1 == One) {
            X(q2);
        }
        if(m0 == One) {
            Z(q2);
        }

        let result = M(q2);

        Reset(q0);
        Reset(q1);
        Reset(q2);

        return result;
    }

    operation relativeStates(): (Result, Result) {
        use (a, b) = (Qubit(), Qubit());

        H(a);
        H(a);
        let resultA = M(a); // always 0

        H(b);
        Z(b);
        H(b);
        let resultB = M(b); // always 1

        Reset(a);
        Reset(b);

        return (resultA, resultB);
    }    


    operation entangleRoll(): (Result, Result) {
        use a = Qubit();
        use b = Qubit();

        H(a);

        CNOT(a, b);

        let resultA = M(a);
        let resultB = M(b);

        Reset(a);
        Reset(b);

        return (resultA, resultB);
    }
    operation simpleQChoice() : Bool {
        use q = Qubit();

        H(q);

        let result = M(q);

        Reset(q);

        if (result == One) {
            return true;
        } else {
            return false;
        }
    }

    @EntryPoint()
    operation Main() : Unit {}
}