package com.designpatterns.strategy.duckBehaviour.flyingBehaviour;
import com.designpatterns.strategy.duckBehaviour.FlyBehaviour;

public class FlyWithWings implements FlyBehaviour {
    
    public void fly() {
        System.out.println("Flying with wings");
    }
}
