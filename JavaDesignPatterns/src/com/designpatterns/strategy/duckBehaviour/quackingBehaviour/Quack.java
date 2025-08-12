package com.designpatterns.strategy.duckBehaviour.quackingBehaviour;
import com.designpatterns.strategy.duckBehaviour.QuackBehaviour;

public class Quack implements QuackBehaviour {
    public void quack() {
        System.out.println("Quacking");
    }
}
